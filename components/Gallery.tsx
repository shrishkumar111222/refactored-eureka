import { getAllProducts } from "@/data";
import { SectionHeading } from "./SectionHeading";
import { PlaceholderImage } from "./PlaceholderImage";

export function Gallery() {
  const items = getAllProducts().slice(0, 8);
  const spans = ["row-span-2", "", "", "row-span-2", "", "row-span-2", "", ""];

  return (
    <section className="bg-cream py-14">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading eyebrow="A peek inside" title="Gallery" />

        <div className="mt-8 grid auto-rows-[120px] grid-cols-2 gap-3 sm:grid-cols-4">
          {items.map((p, i) => (
            <PlaceholderImage
              key={p.id}
              tint={p.tint}
              icon={p.icon}
              alt={p.name}
              className={`w-full rounded-xl2 ${spans[i % spans.length]}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
