"use client";

import { useState } from "react";
import { business } from "@/config/business";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { SectionHeading } from "./SectionHeading";

export function CorporateGifting() {
  const [form, setForm] = useState({ name: "", company: "", quantity: "", occasion: "", message: "" });

  function update<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const lines = [
      `Hi ${business.name}, I'd like to enquire about corporate/bulk gifting.`,
      form.name && `Name: ${form.name}`,
      form.company && `Company: ${form.company}`,
      form.quantity && `Approx. quantity: ${form.quantity}`,
      form.occasion && `Occasion: ${form.occasion}`,
      form.message && `Message: ${form.message}`,
    ].filter(Boolean);
    window.open(buildWhatsAppLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  const inputClass =
    "w-full rounded-lg border border-cream/30 bg-maroon/40 px-3 py-2 text-sm text-cream placeholder:text-cream/50 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-haldi";

  return (
    <section className="bg-maroon py-14 text-cream">
      <div className="mx-auto max-w-4xl px-4">
        <div className="mb-8 h-px w-full bg-gold/40" aria-hidden="true" />
        <SectionHeading
          eyebrow="For teams"
          title="Corporate & bulk gifting"
          subtitle="Festival gifting for offices, teams and client lists — tell us the scale and we'll get back to you."
        />
        <form onSubmit={handleSubmit} className="mt-8 grid gap-4 sm:grid-cols-2">
          <input
            required
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Your name"
            aria-label="Your name"
            className={inputClass}
          />
          <input
            value={form.company}
            onChange={(e) => update("company", e.target.value)}
            placeholder="Company"
            aria-label="Company"
            className={inputClass}
          />
          <input
            value={form.quantity}
            onChange={(e) => update("quantity", e.target.value)}
            placeholder="Approx. quantity"
            aria-label="Approximate quantity"
            className={inputClass}
          />
          <input
            value={form.occasion}
            onChange={(e) => update("occasion", e.target.value)}
            placeholder="Occasion"
            aria-label="Occasion"
            className={inputClass}
          />
          <textarea
            value={form.message}
            onChange={(e) => update("message", e.target.value)}
            placeholder="Anything else we should know?"
            aria-label="Message"
            rows={3}
            className={`${inputClass} sm:col-span-2`}
          />
          <button
            type="submit"
            className="rounded-full bg-haldi px-6 py-3 font-semibold text-maroon transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream sm:col-span-2 sm:w-fit"
          >
            Send enquiry on WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}
