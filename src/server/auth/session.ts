import "server-only";

import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import type { AuthUser } from "@/types/auth";

export async function getCurrentUser(): Promise<AuthUser | null> {
  const session = await auth();

  if (!session?.user?.email) {
    return null;
  }

  return {
    id: session.user.id,
    name: session.user.name ?? "Pengguna",
    email: session.user.email,
    role: session.user.role,
  };
}

export async function requireAdmin(): Promise<AuthUser> {
  const user = await getCurrentUser();

  if (!user || user.role !== "admin") {
    redirect("/login?callbackUrl=/admin");
  }

  return user;
}
