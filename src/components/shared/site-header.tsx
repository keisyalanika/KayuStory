import Link from "next/link";

import { siteConfig } from "@/lib/config/site";
import { MobileMenu } from "@/components/shared/mobile-menu";
import { Logo } from "@/components/shared/logo";

export function SiteHeader() {
  return (
    <>
      <div className="border-b border-border/70 bg-sidebar px-6 py-2 text-sidebar-foreground">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 text-xs">
          <p>Gratis cetak dan pasang hingga 16 foto kenangan.</p>
          <p className="text-sidebar-foreground/70">
            Charger Type-C · Lampu LED hangat · Dirakit di Jakarta
          </p>
        </div>
      </div>

      <header className="sticky top-0 z-30 border-b border-border/80 bg-card/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-2.5">
          <div className="flex items-center gap-8 lg:gap-10">
            <Link href="/" className="shrink-0" title="Kayu Story">
              <Logo />
            </Link>

            <nav className="hidden items-center gap-5 text-xs font-semibold text-muted-foreground lg:flex">
              {siteConfig.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="transition hover:text-foreground"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/login"
              className="hidden rounded-full border border-border px-3.5 py-1.5 text-xs font-semibold text-foreground transition hover:bg-muted sm:block"
            >
              Masuk
            </Link>
            <Link
              href="/toko"
              className="hidden rounded-full bg-primary px-4 py-1.5 text-xs font-bold text-primary-foreground shadow-soft transition hover:bg-primary/90 sm:inline-flex"
            >
              Pesan Kado
            </Link>
            <MobileMenu />
          </div>
        </div>
      </header>
    </>
  );
}
