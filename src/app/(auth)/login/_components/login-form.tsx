"use client";

import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  ShieldCheck,
  ShoppingBag,
  User,
} from "lucide-react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useState } from "react";

import { useLoginForm } from "@/hooks/use-login-form";
import { cn } from "@/lib/utils";

type LoginRole = "customer" | "admin";

function GoogleIcon() {
  return (
    <svg className="size-5" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.96-1.07 7.95-2.9l-3.88-3c-1.08.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.27v3.09A12 12 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29a7.2 7.2 0 0 1 0-4.58V6.62H1.27a12 12 0 0 0 0 10.76l4-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44A11.57 11.57 0 0 0 12 0 12 12 0 0 0 1.27 6.62l4 3.09C6.22 6.86 8.87 4.75 12 4.75z"
      />
    </svg>
  );
}

export function LoginForm({
  googleEnabled,
  callbackUrl,
}: {
  googleEnabled: boolean;
  callbackUrl: string;
}) {
  const [role, setRole] = useState<LoginRole>("admin");
  const [showPassword, setShowPassword] = useState(false);
  const { form, onSubmit, error, clearError } = useLoginForm(callbackUrl);
  const {
    register,
    formState: { errors, isSubmitting },
  } = form;

  return (
    <div className="w-full max-w-md space-y-6">
      <div className="space-y-2 text-center">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
          Kayu Story
        </span>
        <h1 className="font-display text-2xl font-bold">Selamat Datang</h1>
        <p className="text-sm text-muted-foreground">
          Pilih akses masuk untuk melanjutkan ke layanan Kayu Story
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 rounded-2xl border border-border bg-muted p-1.5">
        <button
          type="button"
          onClick={() => {
            setRole("customer");
            clearError();
          }}
          className={cn(
            "flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold transition",
            role === "customer"
              ? "bg-card text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          <ShoppingBag className="size-4 text-primary" aria-hidden="true" />
          <span>Pelanggan (User)</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setRole("admin");
            clearError();
          }}
          className={cn(
            "flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold transition",
            role === "admin"
              ? "bg-sidebar text-sidebar-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          <ShieldCheck
            className="size-4 text-sidebar-primary"
            aria-hidden="true"
          />
          <span>Admin / Staff</span>
        </button>
      </div>

      <div className="rounded-3xl border border-border bg-card p-7 shadow-soft">
        {role === "customer" ? (
          <div className="space-y-4">
            <div className="text-center">
              <h2 className="text-sm font-bold text-foreground">
                Masuk sebagai pelanggan
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Gunakan akun Google untuk memesan, menyimpan foto, dan melacak
                pesanan.
              </p>
            </div>

            {googleEnabled ? (
              <button
                type="button"
                onClick={() => void signIn("google", { callbackUrl: "/toko" })}
                className="flex w-full items-center justify-center gap-3 rounded-xl border border-border bg-white px-4 py-3 text-sm font-semibold text-foreground shadow-xs transition hover:bg-muted"
              >
                <GoogleIcon />
                <span>Lanjutkan dengan Google</span>
              </button>
            ) : (
              <div className="space-y-3">
                <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-[11px] leading-relaxed text-amber-900">
                  <AlertCircle
                    className="mt-0.5 size-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    Login Google belum dikonfigurasi. Tambahkan{" "}
                    <code className="font-mono">AUTH_GOOGLE_ID</code> dan{" "}
                    <code className="font-mono">AUTH_GOOGLE_SECRET</code> pada
                    file <code className="font-mono">.env</code>.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setRole("admin");
                    clearError();
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm font-semibold text-foreground transition hover:bg-muted"
                >
                  <ShieldCheck className="size-4" aria-hidden="true" />
                  Masuk sebagai Admin
                </button>
              </div>
            )}

            <p className="text-center text-[10px] leading-relaxed text-muted-foreground">
              Pemesanan kado juga bisa dilakukan tanpa registrasi.
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-4" noValidate>
            <div>
              <label
                htmlFor="username"
                className="mb-1.5 block text-xs font-bold uppercase text-muted-foreground"
              >
                Username
              </label>
              <div className="relative">
                <User
                  className="absolute left-3.5 top-3.5 size-4 text-muted-foreground"
                  aria-hidden="true"
                />
                <input
                  id="username"
                  type="text"
                  autoComplete="username"
                  placeholder="Masukkan username..."
                  className="input pl-10 text-sm"
                  aria-invalid={Boolean(errors.username)}
                  {...register("username")}
                />
              </div>
              {errors.username ? (
                <span className="mt-1 block text-[10px] font-semibold text-destructive">
                  {errors.username.message}
                </span>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-xs font-bold uppercase text-muted-foreground"
              >
                Kata Sandi
              </label>
              <div className="relative">
                <Lock
                  className="absolute left-3.5 top-3.5 size-4 text-muted-foreground"
                  aria-hidden="true"
                />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Masukkan kata sandi..."
                  className="input pl-10 pr-10 text-sm"
                  aria-invalid={Boolean(errors.password)}
                  {...register("password")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  className="absolute right-3.5 top-3.5 text-muted-foreground transition hover:text-foreground"
                  aria-label={
                    showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"
                  }
                >
                  {showPassword ? (
                    <EyeOff className="size-4" aria-hidden="true" />
                  ) : (
                    <Eye className="size-4" aria-hidden="true" />
                  )}
                </button>
              </div>
              {errors.password ? (
                <span className="mt-1 block text-[10px] font-semibold text-destructive">
                  {errors.password.message}
                </span>
              ) : null}
            </div>

            {error ? (
              <div className="flex items-start gap-2 rounded-xl bg-destructive/10 p-3 text-xs font-semibold text-destructive">
                <AlertCircle
                  className="mt-0.5 size-4 shrink-0"
                  aria-hidden="true"
                />
                <span>{error}</span>
              </div>
            ) : null}

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-sidebar py-3.5 text-sm font-bold text-sidebar-foreground shadow-soft transition hover:bg-sidebar-accent disabled:opacity-60"
            >
              <span>
                {isSubmitting ? "Memproses masuk..." : "Masuk ke Dashboard Internal"}
              </span>
              {!isSubmitting ? (
                <ArrowRight className="size-4" aria-hidden="true" />
              ) : null}
            </button>

            {process.env.NODE_ENV !== "production" ? (
              <p className="rounded-xl border border-dashed border-border bg-muted/50 px-3 py-2 text-center text-[10px] leading-relaxed text-muted-foreground">
                Akun demo:{" "}
                <span className="font-mono font-semibold">admin</span> /{" "}
                <span className="font-mono font-semibold">kayustory123</span>
              </p>
            ) : null}
          </form>
        )}
      </div>

      <p className="text-center text-xs text-muted-foreground">
        Belum punya akun pemesanan?{" "}
        <Link
          href="/toko"
          className="font-semibold text-primary underline underline-offset-2"
        >
          Pesan kado langsung tanpa registrasi
        </Link>
      </p>
    </div>
  );
}
