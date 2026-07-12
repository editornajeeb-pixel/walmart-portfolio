import { profile } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface-2/40 py-10">
      <div className="container flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <p className="font-mono text-xs">Built with Next.js · Tailwind · Framer Motion</p>
      </div>
    </footer>
  );
}
