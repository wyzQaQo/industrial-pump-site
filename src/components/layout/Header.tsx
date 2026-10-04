"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

const navItems = [
  {
    label: "Pumps",
    href: "/pumps",
    children: [
      { label: "Slurry Pumps (AH Series)", href: "/pumps#ah-series" },
      { label: "High Head (HH)", href: "/pumps#hh-series" },
      { label: "Gravel Pumps (G/GH)", href: "/pumps#gh-series" },
      { label: "Vertical Sump (SP)", href: "/pumps#sp-series" },
    ],
  },
  {
    label: "Solutions",
    href: "/solutions",
  },
  {
    label: "Wear Parts",
    href: "/parts",
    children: [
      { label: "Impellers", href: "/parts#impellers" },
      { label: "Volute Liners", href: "/parts#volute-liners" },
      { label: "Throatbushes", href: "/parts#throatbushes" },
      { label: "Shafts & Seals", href: "/parts#shafts-seals" },
    ],
  },
  { label: "Industries", href: "/industries" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <>
      {/* Top marquee bar */}
      <div className="w-full bg-brand-orange/10 border-b border-brand-orange/20 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee">
          <span className="inline-block px-8 py-1.5 text-[11px] font-mono text-brand-orange tracking-wider uppercase">
            ★ Warman AH Equivalent &nbsp;|&nbsp; High Chrome Iron A05 (27% Cr) &nbsp;|&nbsp; 100% Interchangeable &nbsp;|&nbsp; Shipped to 63+ Countries
            &nbsp;|&nbsp; ISO 9001 Certified &nbsp;|&nbsp; 24hr RFQ Response ★ Warman AH Equivalent &nbsp;|&nbsp; High Chrome Iron A05 (27% Cr)
            &nbsp;|&nbsp; 100% Interchangeable &nbsp;|&nbsp; Shipped to 63+ Countries &nbsp;|&nbsp; ISO 9001 Certified &nbsp;|&nbsp; 24hr RFQ Response
          </span>
        </div>
      </div>

      {/* Main nav */}
      <header
        id="mainNav"
        className="sticky top-0 z-50 bg-bg-deep/90 backdrop-blur-xl border-b border-border-subtle transition-all duration-300"
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-brand-orange to-brand-orange-hover flex items-center justify-center font-bold text-white text-lg shadow-[0_0_16px_rgba(232,92,26,0.35)] group-hover:shadow-[0_0_24px_rgba(232,92,26,0.5)] transition-shadow duration-300">
              SW
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-bold text-text-primary leading-tight tracking-tight">
                Sino<span className="text-brand-orange">Wear</span>
              </div>
              <div className="text-[10px] text-text-muted font-mono uppercase tracking-widest">
                Heavy-Duty Pumps
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() =>
                  item.children && setOpenDropdown(item.label)
                }
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={item.href}
                  className="flex items-center gap-1 px-3 py-2 text-sm text-text-secondary hover:text-text-primary transition-colors rounded-md hover:bg-bg-elevated/50"
                >
                  {item.label}
                  {item.children && (
                    <ChevronDown className="w-3.5 h-3.5 text-text-muted" />
                  )}
                </Link>

                {/* Dropdown */}
                {item.children && openDropdown === item.label && (
                  <div className="absolute top-full left-0 mt-1 w-56 bg-bg-card border border-border-default rounded-lg shadow-2xl shadow-black/30 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="py-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2.5 text-sm text-text-secondary hover:text-text-primary hover:bg-bg-elevated/70 transition-colors first:pt-3 last:pb-3"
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

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/resources"
              className="text-xs text-text-muted hover:text-text-secondary transition-colors px-2"
            >
              Download Catalog
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-brand-orange hover:bg-brand-orange-hover rounded-md transition-colors shadow-[0_0_12px_rgba(232,92,26,0.25)] hover:shadow-[0_0_20px_rgba(232,92,26,0.35)]"
            >
              <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Request Quote
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-md text-text-secondary hover:text-text-primary hover:bg-bg-elevated/50 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-border-subtle bg-bg-deep/98 backdrop-blur-xl max-h-[80vh] overflow-y-auto">
            <div className="px-4 py-4 space-y-1">
              {navItems.map((item) => (
                <div key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2.5 text-sm text-text-secondary hover:text-text-primary hover:bg-bg-elevated/50 rounded-md transition-colors"
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="ml-4 space-y-1 mt-0.5">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setMobileOpen(false)}
                          className="block px-3 py-2 text-xs text-text-muted hover:text-text-secondary hover:bg-bg-elevated/30 rounded-md transition-colors"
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
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full text-center px-4 py-2.5 text-sm font-semibold text-white bg-brand-orange hover:bg-brand-orange-hover rounded-md transition-colors"
                >
                  Request Quote
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Scroll progress bar */}
      <div
        id="scrollProgress"
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left bg-gradient-to-r from-brand-orange via-brand-blue to-brand-orange transform scale-x-0"
      />
    </>
  );
}
