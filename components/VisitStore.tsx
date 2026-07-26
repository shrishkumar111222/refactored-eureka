import { business } from "@/config/business";
import { SectionHeading } from "./SectionHeading";
import { DirectionsButton, CallButton } from "./CtaButtons";

export function VisitStore() {
  const hasMapEmbed = !business.mapsEmbedUrl.includes("{{TODO");

  return (
    <section id="visit" className="bg-white/40 py-14">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading eyebrow="Find us" title="Visit the store" />

        <div className="mt-8 grid gap-6 overflow-hidden rounded-xl2 border border-gold/20 bg-white/70 lg:grid-cols-2">
          <div className="aspect-[4/3] w-full bg-cream lg:aspect-auto">
            {hasMapEmbed ? (
              <iframe
                title={`${business.name} location map`}
                src={business.mapsEmbedUrl}
                className="h-full w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="flex h-full min-h-[240px] flex-col items-center justify-center gap-3 p-6 text-center text-ink/60">
                <span className="text-4xl" aria-hidden="true">
                  📍
                </span>
                <p className="text-sm">Map preview pending confirmed store location.</p>
                <DirectionsButton />
              </div>
            )}
          </div>

          <div className="flex flex-col justify-center gap-6 p-6 lg:p-10">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-festive">Address</p>
              <p className="mt-1 text-ink/80">{business.address}</p>
              <p className="text-ink/80">
                {business.city}, {business.state}
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-festive">Hours</p>
              <table className="mt-1 w-full max-w-xs text-sm text-ink/80">
                <tbody>
                  {business.hours.map((h) => (
                    <tr key={h.days}>
                      <td className="py-1 pr-4 font-medium">{h.days}</td>
                      <td className="py-1">{h.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-festive">Phone</p>
              <a href={`tel:${business.phoneE164}`} className="mt-1 block text-ink/80 hover:text-festive">
                {business.phoneDisplay}
              </a>
            </div>

            <div className="flex flex-wrap gap-3">
              <DirectionsButton />
              <CallButton />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
