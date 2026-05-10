import { Instagram } from "lucide-react";

const navItems = [
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#pricing", label: "Pricing" },
];

export function PortfolioHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-glass bg-glass/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-8" aria-label="Primary navigation">
        <a href="/" className="font-display text-sm font-black uppercase tracking-[0.28em] text-foreground transition-colors hover:text-accent">
          Nate Chan
        </a>
        <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground md:gap-7">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              {item.label}
            </a>
          ))}
          <a
            href="https://instagram.com/nate.flicksss"
            aria-label="Instagram"
            className="grid size-9 place-items-center border border-border bg-secondary text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Instagram className="size-4" />
          </a>
        </div>
      </nav>
    </header>
  );
}
