import { Link } from "@tanstack/react-router";
export function TokoFooter() {
  return (
    <footer className="border-t border-border bg-card py-6 text-center text-xs text-muted-foreground flex flex-col items-center justify-center gap-2">
      <Link to="/" className="inline-block opacity-75 hover:opacity-100 transition">
        <img src="/kayu-story-logo.png" alt="Kayu Story" className="h-6 w-auto object-contain" />
      </Link>
      <span>© 2026 Kayu Story · Every Wood Tells a Story</span>
    </footer>
  );
}
