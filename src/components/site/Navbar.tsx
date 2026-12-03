"use client";
import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { navLinks } from "@/data";

function useActiveSection() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    navLinks.forEach((l) => {
      const el = document.getElementById(l.toLowerCase());
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);
  return active;
}

export function Navbar() {
  const active = useActiveSection();
  const link = (l: string) =>
    `text-sm transition-colors hover:text-primary ${
      active === l.toLowerCase() ? "text-primary font-semibold" : "text-foreground/70"
    }`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-primary/15 bg-background/60 backdrop-blur-xl">
      <nav className="relative mx-auto flex h-16 max-w-6xl items-center justify-center px-5 sm:px-8">
        {/* Centered Desktop Nav Links */}
        <ul className="hidden items-center gap-7 md:flex">
          {navLinks.map((l) => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`} className={link(l)}>
                {l}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Trigger positioned on the right */}
        <div className="absolute right-5 flex md:hidden sm:right-8">
          <Sheet>
            <SheetTrigger
              className="inline-flex size-9 items-center justify-center rounded-md text-foreground hover:bg-accent hover:text-accent-foreground"
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="border-primary/20 bg-background">
              <SheetTitle className="font-display px-4 pt-4 text-primary">Menu</SheetTitle>
              <ul className="mt-4 flex flex-col gap-5 px-4">
                {navLinks.map((l) => (
                  <li key={l}>
                    <SheetClose>
                      <a href={`#${l.toLowerCase()}`} className={`${link(l)} text-lg`}>
                        {l}
                      </a>
                    </SheetClose>
                  </li>
                ))}
              </ul>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}