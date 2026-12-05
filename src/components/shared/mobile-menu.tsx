"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

import { siteConfig } from "@/lib/config/site";
import { useLandingUi } from "@/hooks/use-landing-ui";
import { cn } from "@/lib/utils";

export function MobileMenu() {
  const isOpen = useLandingUi((state) => state.isMobileMenuOpen);
  const openMenu = useLandingUi((state) => state.openMobileMenu);
  const closeMenu = useLandingUi((state) => state.closeMobileMenu);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [closeMenu, isOpen]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label="Buka menu"
        aria-expanded={isOpen}
        aria-controls="landing-mobile-menu"
        onClick={openMenu}
        className="flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground"
      >
        <Menu className="size-5" aria-hidden="true" />
      </button>

      <div
        id="landing-mobile-menu"
        className={cn(
          "fixed inset-0 z-50 bg-black/40 backdrop-blur-sm transition",
          isOpen ? "visible opacity-100" : "invisible opacity-0",
        )}
        aria-hidden={!isOpen}
      >
        <div
          className={cn(
            "ml-auto flex h-full w-[min(84vw,360px)] flex-col bg-background p-6 shadow-2xl transition-transform duration-300",
            isOpen ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-lg font-bold">Menu</span>
            <button
              type="button"
              aria-label="Tutup menu"
              onClick={closeMenu}
              className="flex size-10 items-center justify-center rounded-full border border-border bg-card"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <nav className="mt-10 flex flex-col gap-5">
            {siteConfig.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="text-lg font-semibold text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-auto space-y-3 border-t border-border pt-6">
            <Link
              href="/login"
              onClick={closeMenu}
              className="block rounded-full border border-border px-5 py-3 text-center text-sm font-semibold"
            >
              Masuk
            </Link>
            <Link
              href="/toko"
              onClick={closeMenu}
              className="block rounded-full bg-primary px-5 py-3 text-center text-sm font-semibold text-primary-foreground"
            >
              Pesan Kado
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
