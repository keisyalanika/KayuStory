"use client";

import {
  BarChart3,
  Box,
  Columns3,
  DollarSign,
  ExternalLink,
  LogOut,
  Package,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { AdminToastViewport } from "@/app/admin/_components/admin-toast";
import { adminModules } from "@/lib/config/admin";
import { cn } from "@/lib/utils";
import { logoutAction } from "@/server/actions/auth";
import type { AuthUser } from "@/types/auth";

const moduleIcons: Record<string, LucideIcon> = {
  overview: BarChart3,
  orders: Package,
  products: Box,
  produksi: Columns3,
  finance: DollarSign,
};

function isActive(pathname: string, href: string): boolean {
  if (href === "/admin") {
    return pathname === "/admin";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AdminShell({
  user,
  children,
}: {
  user: AuthUser;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const activeModule =
    adminModules.find((module) => isActive(pathname, module.href)) ??
    adminModules[0];

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-sidebar p-5 text-sidebar-foreground md:flex">
        <Link
          href="/"
          className="group flex flex-col gap-1.5"
          title="Kembali ke Beranda"
        >
          <span className="inline-flex items-center justify-center rounded-xl border border-sidebar-border/40 bg-card/95 p-2 shadow-xs">
            <Image
              src="/kayu-story-logo.png"
              alt="Kayu Story"
              width={150}
              height={40}
              className="h-8 w-auto object-contain transition group-hover:scale-105"
            />
          </span>
          <span className="px-1 text-[10px] font-bold uppercase tracking-wider text-sidebar-primary">
            Sistem Manajemen Toko
          </span>
        </Link>

        <nav className="mt-4 flex-1 space-y-1.5">
          {adminModules.map((module) => {
            const Icon = moduleIcons[module.id] ?? BarChart3;
            const active = module.id === activeModule.id;

            return (
              <Link
                key={module.id}
                href={module.href}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-bold transition",
                  active
                    ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-xs"
                    : "text-sidebar-foreground/80 hover:bg-sidebar-accent",
                )}
              >
                <Icon className="size-4" aria-hidden="true" />
                <span>{module.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto space-y-3 border-t border-sidebar-border pt-4 text-xs">
          <div className="space-y-1.5 rounded-xl bg-sidebar-accent p-3 text-[11px]">
            <div className="flex items-center justify-between font-bold text-sidebar-primary">
              <span>Status Sistem</span>
              <span className="size-2 animate-pulse rounded-full bg-accent" />
            </div>
            <div className="flex items-center justify-between text-sidebar-foreground/80">
              <span>Database MySQL</span>
              <span className="font-semibold text-accent">Terhubung</span>
            </div>
            <div className="flex items-center justify-between text-sidebar-foreground/80">
              <span>Auth.js</span>
              <span className="font-semibold text-accent">Aktif</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <div className="flex min-w-0 flex-col">
              <span className="truncate text-xs font-bold text-sidebar-foreground">
                {user.name}
              </span>
              <span className="truncate text-[10px] text-sidebar-foreground/60">
                {user.email}
              </span>
            </div>

            <form action={logoutAction}>
              <button
                type="submit"
                title="Keluar dari Panel Admin"
                className="flex size-8 items-center justify-center rounded-lg bg-sidebar-accent text-sidebar-foreground/80 transition hover:bg-destructive/20 hover:text-destructive"
              >
                <LogOut className="size-3.5" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </aside>

      <main className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between gap-4 border-b border-border bg-card px-4 py-4 sm:px-6">
          <div className="min-w-0">
            <h1 className="truncate font-display text-lg font-bold sm:text-xl">
              {activeModule.title}
            </h1>
            <p className="mt-0.5 truncate text-xs text-muted-foreground">
              Portal operasional internal Kayu Story Gift
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="hidden items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-semibold transition hover:bg-muted sm:inline-flex"
            >
              <ExternalLink className="size-3" aria-hidden="true" />
              Lihat Situs
            </Link>
            <form action={logoutAction} className="sm:hidden">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-semibold text-muted-foreground"
              >
                <LogOut className="size-3" aria-hidden="true" />
                Keluar
              </button>
            </form>
          </div>
        </header>

        <div className="flex gap-2 overflow-x-auto border-b border-border bg-card px-4 py-2 md:hidden">
          {adminModules.map((module) => (
            <Link
              key={module.id}
              href={module.href}
              className={cn(
                "whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold transition",
                module.id === activeModule.id
                  ? "bg-wood text-primary-foreground"
                  : "bg-muted text-muted-foreground",
              )}
            >
              {module.shortLabel}
            </Link>
          ))}
        </div>

        <div className="flex-1 space-y-6 p-4 sm:p-6">{children}</div>
      </main>

      <AdminToastViewport />
    </div>
  );
}
