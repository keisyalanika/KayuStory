import { Link } from "@tanstack/react-router";

export function AuthHeader() {
  return (
    <header className="border-b border-border bg-card/80 backdrop-blur py-3 px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 group"
          title="Kayu Story — Every Wood Tells a Story"
        >
          <img
            src="/kayu-story-logo.png"
            alt="Kayu Story — Every Wood Tells a Story"
            className="h-8 sm:h-9 w-auto object-contain transition group-hover:opacity-90"
          />
        </Link>
        <Link
          to="/"
          className="text-xs font-semibold text-muted-foreground hover:text-foreground transition"
        >
          ← Kembali ke Beranda
        </Link>
      </div>
    </header>
  );
}
