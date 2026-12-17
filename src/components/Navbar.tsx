"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, Award, Activity } from "lucide-react";

const NAV_LINKS = [
  { href: "#hero", label: "Басты бет" },
  { href: "#profile", label: "Визитка • Жетістіктер" },
  { href: "#methodics", label: "ҚМЖ / КТЖ" },
  { href: "#lab", label: "Дидактика • Зертхана" },
  { href: "#media", label: "Медиа-күнделік" },
  { href: "#reflection", label: "Қорытынды" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-asphalt-border bg-asphalt/95 shadow-tactical backdrop-blur-md"
          : "border-b border-asphalt-border/60 bg-asphalt/85 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#hero"
          className="group flex items-center gap-3 focus:outline-none"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-court/40 bg-court/15 transition-transform group-hover:scale-105">
            <Activity className="h-5 w-5 text-court" />
            <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-volt ring-2 ring-asphalt" />
          </div>
          <div className="leading-tight">
            <div className="font-display text-sm font-bold tracking-wider text-chalk uppercase sm:text-base">
              Тилеубай Мақсат
            </div>
            <div className="font-mono text-[11px] tracking-wide text-volt">
              ҮЗДІК МАШЫҚКЕР • МОДУЛЬ III
            </div>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Негізгі мәзір">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-xs font-semibold tracking-wide text-chalk/80 transition-colors hover:bg-asphalt-elevated hover:text-volt"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#lab"
            className="hidden items-center gap-2 rounded-lg border border-volt/40 bg-volt/10 px-3.5 py-2 text-xs font-bold tracking-wide text-volt transition-all hover:bg-volt hover:text-asphalt sm:inline-flex"
          >
            <Award className="h-3.5 w-3.5" />
            <span>IT-Зертхана</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-asphalt-border bg-asphalt-surface text-chalk transition-colors hover:border-court hover:text-court lg:hidden"
            aria-label={mobileOpen ? "Мәзірді жабу" : "Мәзірді ашу"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-asphalt-border bg-asphalt-surface px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Мобильді мәзір">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-lg border border-transparent px-3.5 py-2.5 text-sm font-semibold text-chalk/90 transition-colors hover:border-asphalt-border hover:bg-asphalt-elevated hover:text-volt"
              >
                <span>{item.label}</span>
                <span className="font-mono text-[11px] text-court">→</span>
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
