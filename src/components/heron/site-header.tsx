"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { HeronMark } from "@/components/heron/heron-mark";
import { AppleGlassNav } from "@/components/ui/AppleGlassNav";

const navItems = [
  { name: "Product", href: "#product" },
  { name: "How it works", href: "#how" },
  { name: "Pricing", href: "#pricing" },
  { name: "FAQ", href: "#faq" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5">
        <a
          href="#top"
          className="flex min-h-11 items-center gap-2 rounded-lg text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        >
          <HeronMark className="size-7" />
          <span className="font-display text-[1.65rem] leading-none font-semibold tracking-[-0.03em]">
            Heron
          </span>
        </a>

        <div className="hidden lg:block">
          <AppleGlassNav items={navItems} />
        </div>

        <div className="flex items-center gap-2">
          <a href="#pricing" className="btn btn-primary hidden sm:inline-flex">
            Start free
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex size-11 items-center justify-center rounded-xl border border-ink/15 bg-white text-ink transition-colors duration-150 hover:bg-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink lg:hidden"
          >
            {open ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile menu"
          className="mx-4 rounded-2xl border border-ink/10 bg-white p-2 shadow-[0_14px_34px_-22px_rgba(12,31,24,0.35)] lg:hidden"
        >
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex h-12 items-center rounded-xl px-4 text-base font-medium text-ink transition-colors duration-150 hover:bg-mist focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-pine"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#pricing"
            onClick={() => setOpen(false)}
            className="btn btn-primary mt-2 w-full"
          >
            Start free
          </a>
        </nav>
      )}
    </header>
  );
}
