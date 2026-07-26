"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { business } from "@/config/business";
import { getCategories, getAllProducts } from "@/data";
import { WhatsAppButton, CallButton } from "./CtaButtons";
import { cx } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const categories = getCategories();
  const products = getAllProducts();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const results =
    query.trim().length > 1
      ? products.filter((p) => p.name.toLowerCase().includes(query.trim().toLowerCase())).slice(0, 6)
      : [];

  return (
    <header
      className={cx(
        "sticky top-0 z-50 border-b border-gold/20 bg-cream/95 backdrop-blur transition-all",
        scrolled ? "py-2 shadow-sm" : "py-4"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4">
        <Link href="/" className="flex items-center gap-2 font-display" aria-label={`${business.name} home`}>
          <span className="text-2xl" aria-hidden="true">
            🪔
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-bold text-maroon sm:text-xl">{business.name}</span>
            {business.devanagariName && (
              <span className="hidden text-xs text-festive sm:block">{business.devanagariName}</span>
            )}
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Categories">
          {categories.slice(0, 6).map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className="text-sm font-semibold text-ink/80 hover:text-festive"
            >
              {c.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Search products"
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((v) => !v)}
            className="rounded-full p-2 text-maroon hover:bg-maroon/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-maroon"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" strokeLinecap="round" />
            </svg>
          </button>

          <div className="hidden items-center gap-2 sm:flex">
            <CallButton className="px-4 py-2 text-sm" />
            <WhatsAppButton message={`Hi ${business.name}, I'd like to enquire about a gift.`} className="px-4 py-2 text-sm">
              WhatsApp
            </WhatsAppButton>
          </div>
          <div className="sm:hidden">
            <WhatsAppButton message={`Hi ${business.name}, I'd like to enquire about a gift.`} className="px-3 py-2 text-sm">
              WhatsApp
            </WhatsAppButton>
          </div>

          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="rounded-full p-2 text-maroon hover:bg-maroon/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-maroon lg:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {menuOpen ? <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" /> : <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />}
            </svg>
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="mx-auto mt-3 max-w-7xl px-4">
          <input
            autoFocus
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search hampers, flowers, décor…"
            className="w-full rounded-full border border-gold/30 bg-white px-4 py-2 text-sm focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-maroon"
          />
          {results.length > 0 && (
            <ul className="mt-2 divide-y divide-gold/10 rounded-xl2 border border-gold/20 bg-white shadow-warm">
              {results.map((p) => (
                <li key={p.id}>
                  <Link
                    href={`/category/${p.categorySlug}`}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-cream"
                  >
                    <span aria-hidden="true">{p.icon}</span>
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {menuOpen && (
        <nav className="mx-auto mt-3 flex max-w-7xl flex-col gap-1 px-4 pb-2 lg:hidden" aria-label="Categories">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-2 py-2 text-sm font-semibold text-ink/80 hover:bg-marigold/10 hover:text-festive"
            >
              {c.name}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
