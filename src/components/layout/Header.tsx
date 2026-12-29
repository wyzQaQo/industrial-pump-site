"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown, Globe } from "lucide-react";
import {
  LOCALE_LABELS,
  SUPPORTED_LOCALES,
  getDictionary,
  localePath,
  stripLocalePrefix,
  type Locale,
} from "@/lib/i18n";

interface HeaderProps {
  locale: Locale;
}

export function Header({ locale }: HeaderProps) {
  const dict = getDictionary(locale);
  const pathname = usePathname() || "/";
  const baseRoute = stripLocalePrefix(pathname);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  // Fallback scroll progress update only for browsers lacking CSS scroll-driven animations
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (typeof CSS !== "undefined" && CSS.supports("animation-timeline: scroll()")) {
      return;
    }
    const bar = document.getElementById("scrollProgress");
    if (!bar) return;

    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    {
      label: dict.nav.pumps,
      href: localePath(locale, "/pumps"),
      children: [
        { label: dict.nav.pumpsCeramic, href: localePath(locale, "/pumps#sc-series") },
        { label: dict.nav.pumpsAH, href: localePath(locale, "/pumps#ah-series") },
        { label: dict.nav.pumpsHH, href: localePath(locale, "/pumps#hh-series") },
        { label: dict.nav.pumpsGH, href: localePath(locale, "/pumps#gh-series") },
        { label: dict.nav.pumpsSP, href: localePath(locale, "/pumps#sp-series") },
      ],
    },
    {
      label: dict.nav.solutions,
      href: localePath(locale, "/solutions"),
    },
    {
      label: dict.nav.parts,
      href: localePath(locale, "/parts"),
      children: [
        { label: dict.nav.partsCeramic, href: localePath(locale, "/parts#ceramic") },
        { label: dict.nav.partsImpellers, href: localePath(locale, "/parts#impellers") },
        { label: dict.nav.partsLiners, href: localePath(locale, "/parts#volute-liners") },
        { label: dict.nav.partsSeals, href: localePath(locale, "/parts#shafts-seals") },
      ],
    },
    { label: dict.nav.industries, href: localePath(locale, "/industries") },
    { label: dict.nav.resources, href: localePath(locale, "/resources") },
    { label: dict.nav.about, href: localePath(locale, "/about") },
  ];

  return (
    <>
      {/* Top engineering specification marquee bar */}
      <div className="w-full bg-brand-orange/10 border-b border-brand-orange/20 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee">
          <span className="inline-block px-8 py-1.5 text-[11px] font-mono text-brand-orange tracking-wider uppercase">
            {dict.brand.marquee} &nbsp;•&nbsp; {dict.brand.marquee}
          </span>
        </div>
      </div>

      {/* Main sticky navigation */}
      <header
        id="mainNav"
        className="sticky top-0 z-50 bg-bg-deep/92 backdrop-blur-xl border-b border-border-subtle transition-all duration-300"
      >
        <nav
          aria-label="Primary"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3"
        >
          {/* Brand Logo */}
          <Link href={localePath(locale, "/")} className="flex items-center gap-3 group shrink-0">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-brand-orange to-brand-orange-hover flex items-center justify-center font-black text-white text-sm tracking-tight shadow-[0_0_16px_rgba(232,92,26,0.35)] group-hover:shadow-[0_0_24px_rgba(232,92,26,0.5)] transition-shadow duration-300">
              100P
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-bold text-text-primary leading-tight tracking-tight">
                100<span className="text-brand-orange">Pumps</span>
              </div>
              <div className="text-[10px] text-text-muted font-mono uppercase tracking-widest">
                {dict.brand.tagline}
              </div>
            </div>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={item.href}
                  className="flex items-center gap-1 px-3 py-2 text-sm text-text-secondary hover:text-text-primary transition-colors rounded-md hover:bg-bg-elevated/50"
                >
                  {item.label}
                  {item.children && <ChevronDown className="w-3.5 h-3.5 text-text-muted" />}
                </Link>

                {item.children && openDropdown === item.label && (
                  <div className="absolute top-full left-0 mt-1 w-60 bg-bg-card border border-border-default rounded-lg shadow-2xl shadow-black/40 overflow-hidden">
                    <div className="py-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2.5 text-xs text-text-secondary hover:text-text-primary hover:bg-bg-elevated/70 transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Desktop Language Switcher + CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <div
              role="group"
              aria-label={dict.nav.languageLabel}
              className="inline-flex items-center gap-0.5 rounded-md border border-border-subtle bg-bg-card/80 p-0.5"
            >
              <Globe className="w-3.5 h-3.5 text-text-muted ml-1.5 mr-1" aria-hidden="true" />
              {SUPPORTED_LOCALES.map((loc) => {
                const active = loc === locale;
                return (
                  <Link
                    key={loc}
                    href={localePath(loc, baseRoute)}
                    hrefLang={loc}
                    aria-current={active ? "page" : undefined}
                    className={`px-2 py-1 text-[11px] font-mono rounded transition-colors ${
                      active
                        ? "bg-brand-orange text-white font-bold"
                        : "text-text-secondary hover:text-text-primary hover:bg-bg-elevated"
                    }`}
                  >
                    {LOCALE_LABELS[loc].code}
                  </Link>
                );
              })}
            </div>

            <Link
              href={localePath(locale, "/contact")}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-brand-orange hover:bg-brand-orange-hover rounded-md transition-colors shadow-[0_0_12px_rgba(232,92,26,0.25)] hover:shadow-[0_0_20px_rgba(232,92,26,0.35)] shrink-0"
            >
              {dict.nav.requestQuote}
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <div className="flex xl:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-md text-text-secondary hover:text-text-primary hover:bg-bg-elevated/50 transition-colors"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {/* Mobile menu panel */}
        {mobileOpen && (
          <div className="xl:hidden border-t border-border-subtle bg-bg-deep/98 backdrop-blur-xl max-h-[82vh] overflow-y-auto">
            <div className="px-4 py-4 space-y-2">
              <div className="flex items-center gap-1.5 pb-3 border-b border-border-subtle">
                <Globe className="w-4 h-4 text-text-muted mr-1" aria-hidden="true" />
                {SUPPORTED_LOCALES.map((loc) => (
                  <Link
                    key={loc}
                    href={localePath(loc, baseRoute)}
                    onClick={() => setMobileOpen(false)}
                    className={`px-2.5 py-1 text-xs font-mono rounded border ${
                      loc === locale
                        ? "bg-brand-orange text-white border-brand-orange font-bold"
                        : "text-text-secondary border-border-subtle hover:text-text-primary"
                    }`}
                  >
                    {LOCALE_LABELS[loc].code}
                  </Link>
                ))}
              </div>

              {navItems.map((item) => (
                <div key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2 text-sm text-text-secondary hover:text-text-primary hover:bg-bg-elevated/50 rounded-md transition-colors"
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="ml-4 space-y-0.5 mt-0.5">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setMobileOpen(false)}
                          className="block px-3 py-1.5 text-xs text-text-muted hover:text-text-secondary rounded-md"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              <div className="pt-3 border-t border-border-subtle">
                <Link
                  href={localePath(locale, "/contact")}
                  onClick={() => setMobileOpen(false)}
                  className="block w-full text-center px-4 py-2.5 text-sm font-semibold text-white bg-brand-orange hover:bg-brand-orange-hover rounded-md transition-colors"
                >
                  {dict.nav.requestQuote}
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Pure CSS scroll-driven progress indicator */}
      <div
        id="scrollProgress"
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left bg-gradient-to-r from-brand-orange via-brand-blue to-brand-orange scale-x-0 pointer-events-none"
      />
    </>
  );
}
