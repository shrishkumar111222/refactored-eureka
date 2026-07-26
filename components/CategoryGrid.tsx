import Link from "next/link";
import { getCategories, getCategoryItemCount } from "@/data";
import { SectionHeading } from "./SectionHeading";
import { PlaceholderImage } from "./PlaceholderImage";
import { tintClasses } from "@/lib/utils";

export function CategoryGrid() {
  const categories = getCategories();

  return (
    <section id="categories" className="bg-white/40 py-14">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          eyebrow="Browse"
          title="Shop by category"
          subtitle="Everything we stock, organised the way you'd browse the shop in person."
        />

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((c, i) => {
            const count = getCategoryItemCount(c.slug);
            const tint = tintClasses[c.tint];
            return (
              <Link
                key={c.slug}
                href={`/category/${c.slug}`}
                className={`group flex flex-col overflow-hidden rounded-xl2 border border-gold/20 shadow-sm transition hover:-translate-y-1 hover:shadow-warm ${tint.bg} ${
                  i % 3 === 1 ? "sm:mt-6" : ""
                }`}
              >
                <PlaceholderImage tint={c.tint} icon={c.icon} alt={c.name} className="aspect-[4/3] w-full" />
                <div className="p-4">
                  <h3 className="font-display text-base font-semibold text-maroon">{c.name}</h3>
                  <p className="mt-1 text-xs text-ink/70">
                    {count} {count === 1 ? "item" : "items"}
                  </p>
                  <span className={`mt-2 inline-block text-sm font-semibold ${tint.text}`}>
                    View →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
