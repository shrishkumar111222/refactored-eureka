"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/data";
import { getOccasions } from "@/data";
import { OccasionPill } from "./OccasionPill";
import { ProductCard } from "./ProductCard";
import { QuickViewModal } from "./QuickViewModal";

type Sort = "featured" | "name-asc" | "name-desc";

export function CategoryFilterGrid({ products }: { products: Product[] }) {
  const occasions = getOccasions();
  const [occasion, setOccasion] = useState<string | null>(null);
  const [sort, setSort] = useState<Sort>("featured");
  const [quickView, setQuickView] = useState<Product | null>(null);

  const visible = useMemo(() => {
    let list = occasion ? products.filter((p) => p.occasionSlugs.includes(occasion)) : products;
    list = [...list];
    if (sort === "name-asc") list.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "name-desc") list.sort((a, b) => b.name.localeCompare(a.name));
    if (sort === "featured") list.sort((a, b) => Number(!!b.bestseller) - Number(!!a.bestseller));
    return list;
  }, [products, occasion, sort]);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          <OccasionPill label="All occasions" active={occasion === null} onClick={() => setOccasion(null)} />
          {occasions.map((o) => (
            <OccasionPill key={o.slug} label={o.label} active={occasion === o.slug} onClick={() => setOccasion(o.slug)} />
          ))}
        </div>

        <label className="flex items-center gap-2 text-sm text-ink/70">
          Sort
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="rounded-lg border border-gold/30 bg-white px-2 py-1.5 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-maroon"
          >
            <option value="featured">Featured</option>
            <option value="name-asc">Name: A → Z</option>
            <option value="name-desc">Name: Z → A</option>
          </select>
        </label>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {visible.map((p) => (
          <ProductCard key={p.id} product={p} onQuickView={setQuickView} />
        ))}
      </div>

      {visible.length === 0 && (
        <p className="mt-8 text-center text-ink/70">No items match that filter yet — message us on WhatsApp.</p>
      )}

      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </div>
  );
}
