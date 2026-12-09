import Link from "next/link";

import { siteConfig } from "@/lib/config/site";
import { Logo } from "@/components/shared/logo";

export function SiteFooter() {
  const whatsapp = siteConfig.studio.whatsapp.replace(/^0/, "62");

  return (
    <footer className="mt-auto bg-sidebar text-sidebar-foreground">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Link href="/" className="inline-block">
              <Logo variant="light" />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-sidebar-foreground/70">
              Studio kado kayu personal di {siteConfig.studio.city}. Box dirakit
              dan diuji satu per satu sebelum dikirim.
            </p>
            <p className="mt-4 text-sm text-sidebar-foreground/70">
              WhatsApp{" "}
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-1 font-semibold text-sidebar-foreground underline decoration-sidebar-border underline-offset-4"
              >
                {siteConfig.studio.whatsapp}
              </a>
            </p>
          </div>

          <nav className="grid gap-3 text-sm text-sidebar-foreground/75 sm:grid-cols-2 sm:gap-x-16">
            <Link href="/#koleksi" className="transition hover:text-sidebar-foreground">
              Koleksi
            </Link>
            <Link href="/#lineup" className="transition hover:text-sidebar-foreground">
              Varian kayu
            </Link>
            <Link href="/#cara-pesan" className="transition hover:text-sidebar-foreground">
              Cara pesan
            </Link>
            <Link href="/#lacak" className="transition hover:text-sidebar-foreground">
              Lacak pesanan
            </Link>
            <Link href="/toko" className="transition hover:text-sidebar-foreground">
              Pesan kado
            </Link>
            <Link href="/login" className="transition hover:text-sidebar-foreground">
              Masuk admin
            </Link>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-sidebar-border/70 pt-5 text-xs text-sidebar-foreground/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Kayu Story. Every Wood Tells a Story.</p>
          <p>
            Workshop: {siteConfig.studio.workshop} · {siteConfig.studio.hours}
          </p>
        </div>
      </div>
    </footer>
  );
}
