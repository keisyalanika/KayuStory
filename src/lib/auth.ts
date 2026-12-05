import "server-only";

import bcrypt from "bcryptjs";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";

import { adminIdentity, googleOAuthEnabled } from "@/lib/config/auth";
import { loginSchema } from "@/lib/zod/auth";
import type { UserRole } from "@/types/auth";

async function verifyAdminCredentials(
  username: string,
  password: string,
): Promise<boolean> {
  const passwordHash = process.env.ADMIN_PASSWORD_HASH;

  if (!passwordHash) {
    return false;
  }

  if (username.toLowerCase() !== adminIdentity.username) {
    return false;
  }

  return bcrypt.compare(password, passwordHash);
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

        const isAdmin = await verifyAdminCredentials(
          parsed.data.username,
          parsed.data.password,
        );

        if (!isAdmin) {
          return null;
        }

        return {
          id: "admin-bootstrap",
          name: adminIdentity.name,
          email: adminIdentity.email,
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
