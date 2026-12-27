import { useState } from "react";
import { ArrowUpRight, Menu } from "lucide-react";

import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useLanguage } from "./language-provider";

function LanguageSwitch({ onSelect }: { onSelect?: () => void }) {
  const { language, setLanguage, copy } = useLanguage();

  return (
    <div className="flex items-center rounded-full border border-border bg-card/60 p-1" aria-label={copy.languageLabel}>
      {(["en", "es"] as const).map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={language === option}
          onClick={() => {
            setLanguage(option);
            onSelect?.();
          }}
          className={`rounded-full px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.14em] transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring ${
            language === option ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export function SiteHeader() {
  const { copy } = useLanguage();
  const [open, setOpen] = useState(false);
  const navItems = [
    { href: "#services", label: copy.nav.services },
    { href: "#work", label: copy.nav.work },
    { href: "#estimator", label: copy.nav.estimator },
    { href: "#about", label: copy.nav.about },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-[4.75rem] w-full max-w-7xl items-center justify-between gap-5 px-5 sm:px-8 lg:px-12">
        <a href="#top" className="group flex shrink-0 items-center gap-3 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring">
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-primary/60 bg-card font-display text-sm italic text-primary transition-colors group-hover:bg-primary/10">
            SG
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-primary shadow-[0_0_12px_var(--primary)]" />
          </span>
          <span className="hidden min-w-0 sm:block">
            <span className="block truncate text-[0.68rem] font-bold uppercase tracking-[0.2em] text-foreground">SG Digital</span>
            <span className="block text-[0.58rem] uppercase tracking-[0.24em] text-muted-foreground">Engineering</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <LanguageSwitch />
          </div>
          <a href="#contact" className="hidden items-center gap-1.5 rounded-full border border-primary/40 px-4 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary/10 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring md:inline-flex">
            {copy.nav.contact}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button type="button" aria-label={copy.nav.menu} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-primary/60 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring lg:hidden">
                <Menu className="h-4 w-4" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" closeLabel={copy.nav.close} className="w-[min(88vw,380px)] border-border bg-card p-0">
              <SheetHeader className="border-b border-border p-6 text-left">
                <SheetTitle className="font-display text-3xl italic tracking-[-0.04em] text-foreground">SG Digital</SheetTitle>
                <SheetDescription className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Engineering</SheetDescription>
              </SheetHeader>
              <nav className="flex flex-col p-4" aria-label="Mobile navigation">
                {navItems.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <a href={item.href} className="flex items-center justify-between border-b border-border/60 px-2 py-5 font-display text-2xl italic text-foreground transition-colors hover:text-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring">
                      {item.label}
                      <ArrowUpRight className="h-4 w-4 text-primary" />
                    </a>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <a href="#contact" className="mt-5 inline-flex items-center justify-between rounded-2xl bg-primary px-5 py-4 text-sm font-semibold text-primary-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring">
                    {copy.nav.contact}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </SheetClose>
              </nav>
              <div className="border-t border-border p-6">
                <LanguageSwitch onSelect={() => setOpen(false)} />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}