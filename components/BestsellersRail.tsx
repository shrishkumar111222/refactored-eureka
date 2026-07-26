"use client";

import { useState } from "react";
import { getBestsellers, type Product } from "@/data";
import { SectionHeading } from "./SectionHeading";
import { ProductCard } from "./ProductCard";
import { QuickViewModal } from "./QuickViewModal";

export function BestsellersRail() {
  const bestsellers = getBestsellers();
  const [quickView, setQuickView] = useState<Product | null>(null);

  return (
    <section className="bg-cream py-14">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading eyebrow="Popular" title="Bestsellers" subtitle="What customers ask for most." />
      </div>

      <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4">
        {bestsellers.map((p) => (
          <ProductCard key={p.id} product={p} onQuickView={setQuickView} className="w-64 shrink-0 snap-start" />
        ))}
      </div>

      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </section>
  );
}
