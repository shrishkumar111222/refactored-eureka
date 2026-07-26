import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCategories, getCategoryBySlug, getProductsByCategory } from "@/data";
import { business } from "@/config/business";
import { SectionHeading } from "@/components/SectionHeading";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { CategoryFilterGrid } from "@/components/CategoryFilterGrid";

export function generateStaticParams() {
  return getCategories().map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const category = getCategoryBySlug(params.slug);
  if (!category) return {};
  return {
    title: `${category.name} in ${business.city}`,
    description: `${category.description} Order on WhatsApp or call ${business.name} in ${business.city}.`,
  };
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = getCategoryBySlug(params.slug);
  if (!category) notFound();

  const products = getProductsByCategory(category.slug);

  return (
    <section className="py-14">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-center">
          <PlaceholderImage
            tint={category.tint}
            icon={category.icon}
            alt={category.name}
            className="h-28 w-28 shrink-0 rounded-xl2"
            priority
          />
          <SectionHeading eyebrow="Category" title={category.name} subtitle={category.description} />
        </div>

        <CategoryFilterGrid products={products} />
      </div>
    </section>
  );
}
