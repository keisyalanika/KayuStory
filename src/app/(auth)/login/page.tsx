import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { LoginForm } from "@/app/(auth)/login/_components/login-form";
import { auth } from "@/lib/auth";
import { googleOAuthEnabled } from "@/lib/config/auth";

export const metadata: Metadata = {
  title: "Masuk Akun",
  description:
    "Masuk ke akun pelanggan Kayu Story atau portal staff internal untuk mengelola pesanan kado kayu.",
};

type LoginPageProps = {
  searchParams: Promise<{ callbackUrl?: string | string[] }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const session = await auth();

  if (session?.user?.role === "admin") {
    redirect("/admin");
  }

  const params = await searchParams;
  const rawCallback = params.callbackUrl;
  const callbackUrl = Array.isArray(rawCallback)
    ? rawCallback[0]
    : rawCallback;

  return (
    <LoginForm
      googleEnabled={googleOAuthEnabled}
      callbackUrl={callbackUrl ?? "/admin"}
    />
  );
}
