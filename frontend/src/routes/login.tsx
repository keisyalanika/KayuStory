import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";

import { ApiError, persistSession } from "@/api/ksg-client";
import { AuthFooter } from "@/components/auth/AuthFooter";
import { AuthHeader } from "@/components/auth/AuthHeader";
import { LoginPanel } from "@/components/auth/LoginPanel";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Masuk Akun — Kayu Story" },
      {
        name: "description",
        content:
          "Masuk ke akun pelanggan untuk memesan dan melacak kado kayu kustom, atau akses portal staff admin Kayu Story.",
      },
    ],
  }),
  component: LoginPage,
});

export function LoginPage() {
  const navigate = useNavigate();
  const [role, setRole] = useState<"customer" | "admin">("customer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  const handleLogin = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsLoading(true);
    setErrorMsg(null);
    setFieldErrors({});

    try {
      await new Promise((resolve) => setTimeout(resolve, 400));
      if (role === "customer") {
        await persistSession({
          role: "customer",
          name: email ? (email.split("@")[0] ?? email) : "Keisya Lanika",
          email: email || "keisya.lanika@gmail.com",
        });
        navigate({ to: "/toko" });
      } else {
        await persistSession({
          role: "admin",
          name: "Admin Operasional",
          email: email || "admin@kayustorygift.com",
        });
        navigate({ to: "/admin" });
      }
    } catch (error) {
      if (error instanceof ApiError) {
        setFieldErrors(error.errors);
        setErrorMsg(error.message);
      } else {
        setErrorMsg("Gagal memproses masuk. Silakan coba lagi.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickCustomer = async () => {
    setEmail("keisya.lanika@gmail.com");
    setPassword("••••••••");
    setRole("customer");
    await persistSession({
      role: "customer",
      name: "Keisya Lanika",
      email: "keisya.lanika@gmail.com",
    });
    navigate({ to: "/toko" });
  };

  const handleQuickAdmin = async () => {
    setEmail("admin@kayustorygift.com");
    setPassword("••••••••");
    setRole("admin");
    await persistSession({
      role: "admin",
      name: "Admin Operasional",
      email: "admin@kayustorygift.com",
    });
    navigate({ to: "/admin" });
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-background font-sans text-foreground">
      <AuthHeader />
      <LoginPanel
        role={role}
        setRole={setRole}
        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
        showPassword={showPassword}
        setShowPassword={setShowPassword}
        isLoading={isLoading}
        errorMsg={errorMsg}
        setErrorMsg={setErrorMsg}
        fieldErrors={fieldErrors}
        handleLogin={handleLogin}
        handleQuickCustomer={handleQuickCustomer}
        handleQuickAdmin={handleQuickAdmin}
      />
      <AuthFooter />
    </div>
  );
}
