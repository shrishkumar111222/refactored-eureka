"use client";

import { useState } from "react";
import { business } from "@/config/business";
import { SectionHeading } from "./SectionHeading";

function buildFaqs() {
  const faqs: { q: string; a: string }[] = [
    {
      q: "How do I place an order?",
      a: "Message us on WhatsApp or call the store directly — tell us the occasion and we'll take it from there.",
    },
    {
      q: "Can I get a hamper customised?",
      a: "Yes. Use the hamper builder above to pick an occasion and budget band, or just describe what you want on WhatsApp.",
    },
    {
      q: "Do you take bulk or corporate orders?",
      a: "Yes — use the corporate gifting form above or message us with quantity and occasion details.",
    },
    {
      q: business.offersDelivery ? "Do you deliver?" : "Is delivery available?",
      a: business.offersDelivery
        ? "Yes, we deliver — message us with your address to confirm coverage and timing."
        : "Message us on WhatsApp with your location and we'll confirm whether delivery is possible for your order.",
    },
    {
      q: "Can I pick up my order in-store?",
      a: business.offersStorePickup
        ? "Yes, store pickup is available — we'll let you know when your order is ready."
        : "Message us to confirm pickup options for your order.",
    },
    {
      q: "What are your store timings?",
      a: business.hours.map((h) => `${h.days}: ${h.time}`).join(" · "),
    },
    {
      q: "Do you offer same-day flowers?",
      a: business.offersSameDayFlowers
        ? "For select bouquets, yes — confirm availability for your date on WhatsApp."
        : "Message us on WhatsApp with your date and we'll confirm what's possible.",
    },
    {
      q: "What payment modes do you accept?",
      a: "Ask us on WhatsApp or call — we'll confirm the payment options available for your order.",
    },
  ];
  return faqs;
}

export function FAQ() {
  const faqs = buildFaqs();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-white/40 py-14">
      <div className="mx-auto max-w-3xl px-4">
        <SectionHeading eyebrow="Questions" title="Frequently asked questions" align="center" />

        <div className="mt-8 divide-y divide-gold/20 rounded-xl2 border border-gold/20 bg-white/70">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-maroon focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-maroon"
                  >
                    {f.q}
                    <span aria-hidden="true" className={`text-xl transition-transform ${isOpen ? "rotate-45" : ""}`}>
                      +
                    </span>
                  </button>
                </h3>
                {isOpen && (
                  <div id={`faq-panel-${i}`} className="px-5 pb-4 text-sm text-ink/75">
                    {f.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
