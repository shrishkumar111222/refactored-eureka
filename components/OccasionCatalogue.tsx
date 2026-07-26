"use client";

import { useMemo, useState } from "react";
import { getOccasions, getProductsByOccasion, type Product } from "@/data";
import { OccasionPill } from "./OccasionPill";
import { ProductCard } from "./ProductCard";
import { SectionHeading } from "./SectionHeading";
import { QuickViewModal } from "./QuickViewModal";

export function OccasionCatalogue() {
  const occasions = getOccasions();
  const [active, setActive] = useState<string | null>(null);
  const [quickView, setQuickView] = useState<Product | null>(null);

  const filtered = useMemo(() => getProductsByOccasion(active), [active]);

  return (
    <section id="occasions" className="bg-cream py-14">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          eyebrow="Shop by occasion"
          title="What are you celebrating?"
          subtitle="Tap an occasion to see gifts we can put together for it."
        />

        <div className="sticky top-[64px] z-20 -mx-4 mt-6 flex gap-2 overflow-x-auto bg-cream/95 px-4 py-3 backdrop-blur sm:static sm:flex-wrap sm:bg-transparent sm:backdrop-blur-0">
          <OccasionPill label="All" active={active === null} onClick={() => setActive(null)} />
          {occasions.map((o) => (
            <OccasionPill
              key={o.slug}
              label={o.label}
              active={active === o.slug}
              onClick={() => setActive(o.slug)}
            />
          ))}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} onQuickView={setQuickView} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-8 text-center text-ink/70">
            Nothing tagged for this occasion yet — message us on WhatsApp and we&apos;ll help you find it.
          </p>
        )}
      </div>

      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </section>
  );
}
