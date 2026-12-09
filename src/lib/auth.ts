import "server-only";

import bcrypt from "bcryptjs";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";

import { googleOAuthEnabled } from "@/lib/config/auth";
import { prisma } from "@/lib/db";
import { loginSchema } from "@/lib/zod/auth";
import type { UserRole } from "@/types/auth";

async function findAdminUser(username: string, password: string) {
  const user = await prisma.users.findUnique({
    where: { username: username.trim().toLowerCase() },
  });

  if (!user?.password_hash || user.role !== "admin") {
    return null;
  }

  const passwordMatches = await bcrypt.compare(password, user.password_hash);

  return passwordMatches ? user : null;
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: process.env.AUTH_SECRET,
  trustHost: true,
  session: {
    strategy: "jwt",
    maxAge: 60 * 60 * 8,
  },
  pages: {
    signIn: "/login",
  },
  providers: [
    Credentials({
      name: "Username dan Kata Sandi",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Kata Sandi", type: "password" },
      },
      authorize: async (credentials) => {
        const parsed = loginSchema.safeParse(credentials);

        if (!parsed.success) {
          return null;
        }

        const admin = await findAdminUser(
          parsed.data.username,
          parsed.data.password,
        );

        if (!admin) {
          return null;
        }

        return {
          id: admin.id,
          name: admin.name ?? "Admin Operasional",
          email: admin.email ?? undefined,
          role: "admin" as UserRole,
        };
      },
    }),
    ...(googleOAuthEnabled
      ? [
          Google({
            allowDangerousEmailAccountLinking: true,
          }),
        ]
      : []),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user.role ?? "customer") as UserRole;
      }

      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id =
          typeof token.id === "string" ? token.id : (token.sub ?? "");
        session.user.role = (token.role ?? "customer") as UserRole;
      }

      return session;
    },
  },
});
