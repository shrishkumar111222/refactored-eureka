import type { Product } from "@/data";
import { getCategoryBySlug } from "@/data";
import { PlaceholderImage } from "./PlaceholderImage";
import { WhatsAppButton } from "./CtaButtons";
import { business } from "@/config/business";

export function ProductCard({
  product,
  onQuickView,
  className,
}: {
  product: Product;
  onQuickView?: (product: Product) => void;
  className?: string;
}) {
  const category = getCategoryBySlug(product.categorySlug);
  const message = `Hi ${business.name}, I'd like to enquire about the ${product.name}.`;

  return (
    <article
      className={`group flex w-full flex-col overflow-hidden rounded-xl2 border border-gold/20 bg-white/60 shadow-sm transition hover:-translate-y-1 hover:shadow-warm ${className ?? ""}`}
    >
      <button
        type="button"
        onClick={() => onQuickView?.(product)}
        className="block text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon"
        aria-label={`Quick view ${product.name}`}
      >
        <PlaceholderImage
          tint={product.tint}
          icon={product.icon}
          alt={product.name}
          className="aspect-square w-full"
        />
      </button>
      <div className="flex flex-1 flex-col gap-2 p-4">
        {category && (
          <span className="w-fit rounded-full bg-haldi/30 px-2.5 py-0.5 text-xs font-semibold text-maroon">
            {category.name}
          </span>
        )}
        <h3 className="font-display text-lg font-semibold text-maroon">{product.name}</h3>
        <p className="text-sm text-ink/75">{product.shortLine}</p>
        <div className="mt-auto pt-2">
          <WhatsAppButton message={message} className="w-full px-4 py-2 text-sm">
            Enquire on WhatsApp
          </WhatsAppButton>
        </div>
      </div>
    </article>
  );
}
