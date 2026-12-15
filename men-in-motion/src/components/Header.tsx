"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { nav, primaryCta } from "@/content/site";
import { Logo } from "./Logo";
import { cn } from "@/lib/utils";

const norm = (p: string) => (p.endsWith("/") ? p : `${p}/`);

export function Header() {
  const pathname = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? norm(pathname) === "/" : norm(pathname).startsWith(href));
  const onBookPage = norm(pathname).startsWith(primaryCta.href);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300",
        scrolled || open ? "border-b border-line bg-ink/92 backdrop-blur-md" : "border-b border-transparent",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-lime focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <div className="container-x flex h-[72px] items-center justify-between gap-6 lg:h-20">
        <Logo className="h-6 w-auto lg:h-7" />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "relative py-2 text-[0.9rem] transition-colors hover:text-bone",
                    isActive(item.href) ? "text-bone" : "text-mute",
                  )}
                >
                  {item.label}
                  {isActive(item.href) && <span aria-hidden className="absolute inset-x-0 -bottom-0.5 h-px bg-lime" />}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={primaryCta.href}
            aria-current={onBookPage ? "page" : undefined}
            className="hidden items-center gap-2 rounded-[2px] bg-lime px-5 py-3 font-display text-sm font-semibold text-ink transition-colors hover:bg-lime-2 sm:inline-flex"
          >
            Book a consultation
            <ArrowRight aria-hidden className="size-4" />
          </Link>
          <button
            type="button"
            className="-mr-2 inline-flex size-11 items-center justify-center text-bone lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100svh-72px)] overflow-y-auto border-t border-line bg-ink lg:hidden"
      >
        <nav aria-label="Mobile" className="container-x flex min-h-full flex-col pb-8 pt-4">
          <ul className="divide-y divide-line">
            {nav.map((item, i) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="flex items-baseline gap-4 py-5 font-display text-3xl font-semibold tracking-tight"
                >
                  <span className="w-6 text-xs font-medium text-mute-2">0{i + 1}</span>
                  <span className={isActive(item.href) ? "text-lime" : "text-bone"}>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-10">
            <Link
              href={primaryCta.href}
              className="flex w-full items-center justify-center gap-3 rounded-[2px] bg-lime px-6 py-4 font-display font-semibold text-ink"
            >
              {primaryCta.label}
              <ArrowRight aria-hidden className="size-4" />
            </Link>
            <p className="mt-4 text-center text-sm text-mute">Free, no-obligation conversation with Dawit.</p>
          </div>
        </nav>
      </div>
    </header>
  );
}
