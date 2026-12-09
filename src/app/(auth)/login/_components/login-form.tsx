"use client";

import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  ShieldCheck,
  User,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { useLoginForm } from "@/hooks/use-login-form";

export function LoginForm({ callbackUrl }: { callbackUrl: string }) {
  const [showPassword, setShowPassword] = useState(false);
  const { form, onSubmit, error } = useLoginForm(callbackUrl);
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
        <h1 className="font-display text-2xl font-bold">Masuk Admin</h1>
        <p className="text-sm text-muted-foreground">
          Portal internal untuk mengelola pesanan, produksi, dan pengiriman.
        </p>
      </div>

      <div className="rounded-3xl border border-border bg-card p-7 shadow-soft">
        <div className="mb-5 flex items-center gap-2 rounded-2xl bg-secondary/60 px-3 py-2.5 text-[11px] font-semibold text-muted-foreground">
          <ShieldCheck className="size-4 shrink-0 text-primary" aria-hidden="true" />
          Area khusus admin / staff Kayu Story.
        </div>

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
                  showPassword
                    ? "Sembunyikan kata sandi"
                    : "Tampilkan kata sandi"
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
              {isSubmitting ? "Memproses masuk..." : "Masuk ke Dashboard"}
            </span>
            {!isSubmitting ? (
              <ArrowRight className="size-4" aria-hidden="true" />
            ) : null}
          </button>
        </form>
      </div>

      <p className="text-center text-xs text-muted-foreground">
        <Link
          href="/toko"
          className="font-semibold text-primary underline underline-offset-2"
        >
          Kembali ke katalog
        </Link>
      </p>
    </div>
  );
}
