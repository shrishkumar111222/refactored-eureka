import { getProductsByCategory } from "@/data";
import { business } from "@/config/business";
import { SectionHeading } from "./SectionHeading";
import { PlaceholderImage } from "./PlaceholderImage";
import { WhatsAppButton } from "./CtaButtons";

export function FlowersBlock() {
  const flowers = getProductsByCategory("fresh-flowers");

  return (
    <section className="bg-leaf/5 py-14">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          eyebrow="Fresh"
          title="Fresh flowers, bouquets & wedding décor"
          subtitle={
            business.offersSameDayFlowers
              ? "Same-day availability for select bouquets — confirm on WhatsApp."
              : "Message us on WhatsApp to check availability for your date."
          }
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {flowers.map((p) => (
            <div key={p.id} className="flex gap-4 rounded-xl2 border border-leaf/20 bg-white/70 p-4">
              <PlaceholderImage tint={p.tint} icon={p.icon} alt={p.name} className="h-24 w-24 shrink-0 rounded-xl" />
              <div>
                <h3 className="font-display font-semibold text-maroon">{p.name}</h3>
                <p className="mt-1 text-sm text-ink/70">{p.shortLine}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <WhatsAppButton message={`Hi ${business.name}, I'd like to enquire about fresh flowers.`}>
            Enquire about flowers
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
