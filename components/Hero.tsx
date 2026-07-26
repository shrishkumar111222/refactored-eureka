import { business } from "@/config/business";
import { WhatsAppButton, DirectionsButton } from "./CtaButtons";
import { PlaceholderImage } from "./PlaceholderImage";
import { getBestsellers } from "@/data";

export function Hero() {
  const cards = getBestsellers().slice(0, 3);
  const categoryLine = business.categoryList.slice(0, 3).join(", ").toLowerCase();

  return (
    <section className="relative overflow-hidden bg-cream">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #C9A227 1.5px, transparent 1.5px)",
          backgroundSize: "26px 26px",
        }}
      />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 lg:grid-cols-2 lg:items-center lg:py-20">
        <div className="animate-fade-rise">
          <p className="mb-3 inline-block rounded-full bg-festive/10 px-3 py-1 text-sm font-semibold text-festive">
            {business.city !== "Your City" ? `Serving ${business.city}` : "Local gift & festive-goods shop"}
          </p>
          <h1 className="font-display text-4xl font-extrabold leading-tight text-maroon sm:text-5xl">
            {categoryLine.charAt(0).toUpperCase() + categoryLine.slice(1)} in {business.city}.
          </h1>
          <p className="mt-4 max-w-lg text-lg text-ink/80">
            {business.tagline || "Tell us the occasion — we'll help you find the right gift."}
            {business.offersStorePickup && " Walk in for store pickup, or message us on WhatsApp."}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <WhatsAppButton message={`Hi ${business.name}, I'd like to order a gift.`}>
              Order on WhatsApp
            </WhatsAppButton>
            <DirectionsButton />
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-gold/20 pt-5 text-sm text-ink/70">
            {business.rating && (
              <span className="font-semibold text-maroon">
                ★ {business.rating.value} ({business.rating.count} reviews)
              </span>
            )}
            <span>
              Call before you visit — {business.hours[0]?.days}: {business.hours[0]?.time}
            </span>
          </div>
        </div>

        <div className="relative mx-auto h-[340px] w-full max-w-md sm:h-[400px]" aria-hidden="true">
          {cards.map((p, i) => (
            <PlaceholderImage
              key={p.id}
              tint={p.tint}
              icon={p.icon}
              alt={p.name}
              priority={i === 0}
              className={`absolute h-56 w-56 rounded-xl2 border-4 border-cream shadow-warm sm:h-64 sm:w-64 ${
                i === 0
                  ? "left-1/2 top-0 -translate-x-1/2 -rotate-3"
                  : i === 1
                    ? "left-0 top-24 rotate-6 sm:top-28"
                    : "right-0 top-24 -rotate-6 sm:top-28"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
