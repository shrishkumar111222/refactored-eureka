"use client";

import { useState } from "react";
import { getOccasions, getBudgetBands, type BudgetBand } from "@/data";
import { SectionHeading } from "./SectionHeading";
import { WhatsAppButton } from "./CtaButtons";
import { business } from "@/config/business";
import { cx } from "@/lib/utils";

const steps = [
  { icon: "🎉", title: "Pick an occasion", desc: "Diwali, a wedding, a birthday — tell us what it's for." },
  { icon: "💰", title: "Pick a budget band", desc: "Choose a range and we'll confirm exact pricing on WhatsApp." },
  { icon: "🎁", title: "We build it", desc: "We put together a hamper and send you photos before you commit." },
];

export function HamperBuilder() {
  const occasions = getOccasions();
  const bands = getBudgetBands();
  const [occasion, setOccasion] = useState(occasions[0]?.slug ?? "");
  const [band, setBand] = useState<BudgetBand>(bands[1]?.slug ?? "popular");

  const occasionLabel = occasions.find((o) => o.slug === occasion)?.label ?? occasion;
  const bandLabel = bands.find((b) => b.slug === band)?.label ?? band;
  const message = `Hi ${business.name}, I need a ${occasionLabel} hamper in the ${bandLabel} range.`;

  return (
    <section id="hamper-builder" className="bg-marigold/5 py-14">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          eyebrow="Signature"
          title="Build your hamper"
          subtitle="No prices are locked in here — this just starts the right conversation on WhatsApp."
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {steps.map((s) => (
            <div key={s.title} className="rounded-xl2 border border-gold/20 bg-white/70 p-5">
              <span className="text-3xl" aria-hidden="true">
                {s.icon}
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold text-maroon">{s.title}</h3>
              <p className="mt-1 text-sm text-ink/75">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-8 rounded-xl2 border border-gold/20 bg-white/70 p-6 lg:grid-cols-2 lg:p-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-festive">1. Occasion</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {occasions.map((o) => (
                <button
                  key={o.slug}
                  type="button"
                  onClick={() => setOccasion(o.slug)}
                  aria-pressed={occasion === o.slug}
                  className={cx(
                    "rounded-full border px-3 py-1.5 text-sm font-semibold transition",
                    occasion === o.slug
                      ? "border-marigold bg-marigold text-maroon"
                      : "border-gold/30 text-ink/70 hover:border-marigold"
                  )}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-festive">2. Budget band</p>
            <div className="mt-3 grid gap-2">
              {bands.map((b) => (
                <button
                  key={b.slug}
                  type="button"
                  onClick={() => setBand(b.slug)}
                  aria-pressed={band === b.slug}
                  className={cx(
                    "rounded-xl border px-4 py-2 text-left transition",
                    band === b.slug
                      ? "border-leaf bg-leaf/10"
                      : "border-gold/30 hover:border-leaf/60"
                  )}
                >
                  <span className="block font-semibold text-maroon">{b.label}</span>
                  <span className="block text-xs text-ink/70">{b.note}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="text-sm font-semibold uppercase tracking-wide text-festive">3. Send it</p>
            <p className="mt-2 text-sm text-ink/70">
              We&apos;ll open WhatsApp with: &ldquo;Hi {business.name}, I need a {occasionLabel} hamper in the{" "}
              {bandLabel} range.&rdquo;
            </p>
            <WhatsAppButton message={message} className="mt-4">
              Send this to WhatsApp
            </WhatsAppButton>
          </div>
        </div>
      </div>
    </section>
  );
}
