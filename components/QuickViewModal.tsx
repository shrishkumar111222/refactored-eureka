"use client";

import { useEffect, useRef } from "react";
import type { Product } from "@/data";
import { getCategoryBySlug } from "@/data";
import { PlaceholderImage } from "./PlaceholderImage";
import { WhatsAppButton } from "./CtaButtons";
import { business } from "@/config/business";

export function QuickViewModal({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!product) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [product, onClose]);

  if (!product) return null;
  const category = getCategoryBySlug(product.categorySlug);
  const message = `Hi ${business.name}, I'd like to enquire about the ${product.name}.`;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quickview-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-xl2 bg-white shadow-warm"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute right-3 top-3 z-10 rounded-full bg-white/90 p-2 text-maroon shadow focus-visible:outline focus-visible:outline-2 focus-visible:outline-maroon"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
          </svg>
        </button>
        <PlaceholderImage tint={product.tint} icon={product.icon} alt={product.name} className="aspect-[4/3] w-full" />
        <div className="p-6">
          {category && (
            <span className="w-fit rounded-full bg-haldi/30 px-2.5 py-0.5 text-xs font-semibold text-maroon">
              {category.name}
            </span>
          )}
          <h3 id="quickview-title" className="mt-2 font-display text-2xl font-bold text-maroon">
            {product.name}
          </h3>
          <p className="mt-2 text-ink/80">{product.shortLine}</p>
          <WhatsAppButton message={message} className="mt-6 w-full">
            Enquire on WhatsApp
          </WhatsAppButton>
        </div>
      </div>
    </div>
  );
}
