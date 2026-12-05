import Link from "next/link";

import { Logo } from "@/components/shared/logo";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="border-b border-border/70 bg-card/80 px-6 py-3 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Link href="/" title="Kayu Story">
            <Logo />
          </Link>
          <Link
            href="/"
            className="text-xs font-semibold text-muted-foreground transition hover:text-foreground"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-6 py-12">
        {children}
      </main>

      <footer className="border-t border-border/70 px-6 py-4 text-center text-[11px] text-muted-foreground">
        © 2026 Kayu Story · Every Wood Tells a Story
      </footer>
    </div>
  );
}
