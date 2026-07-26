"use client";

import { useState } from "react";
import { business } from "@/config/business";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function ContactForm() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  function update<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const lines = [
      `Hi ${business.name}, I have an enquiry.`,
      form.name && `Name: ${form.name}`,
      form.phone && `Phone: ${form.phone}`,
      form.message && `Message: ${form.message}`,
    ].filter(Boolean);
    window.open(buildWhatsAppLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  const inputClass =
    "w-full rounded-lg border border-gold/30 bg-white px-3 py-2 text-sm focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-maroon";

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <input
        required
        value={form.name}
        onChange={(e) => update("name", e.target.value)}
        placeholder="Your name"
        aria-label="Your name"
        className={inputClass}
      />
      <input
        value={form.phone}
        onChange={(e) => update("phone", e.target.value)}
        placeholder="Phone number"
        aria-label="Phone number"
        className={inputClass}
      />
      <textarea
        required
        value={form.message}
        onChange={(e) => update("message", e.target.value)}
        placeholder="How can we help?"
        aria-label="Message"
        rows={4}
        className={inputClass}
      />
      <button
        type="submit"
        className="w-fit rounded-full bg-leaf px-6 py-3 font-semibold text-cream shadow-warm transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon"
      >
        Send on WhatsApp
      </button>
    </form>
  );
}
