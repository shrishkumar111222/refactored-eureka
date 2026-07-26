import type { Metadata } from "next";
import { business } from "@/config/business";
import { SectionHeading } from "@/components/SectionHeading";
import { CallButton, WhatsAppButton, DirectionsButton } from "@/components/CtaButtons";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${business.name} in ${business.city} — call, WhatsApp or visit the store.`,
};

export default function ContactPage() {
  return (
    <section className="py-14">
      <div className="mx-auto max-w-4xl px-4">
        <SectionHeading eyebrow="Get in touch" title="Contact us" />

        <div className="mt-8 grid gap-10 sm:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-festive">Details</p>
            <address className="mt-2 space-y-1 not-italic text-ink/80">
              <p>{business.address}</p>
              <p>
                {business.city}, {business.state}
              </p>
              <p>
                <a href={`tel:${business.phoneE164}`} className="hover:text-festive">
                  {business.phoneDisplay}
                </a>
              </p>
              <p>
                <a href={`mailto:${business.email}`} className="hover:text-festive">
                  {business.email}
                </a>
              </p>
            </address>

            <div className="mt-6 flex flex-wrap gap-3">
              <CallButton />
              <WhatsAppButton message={`Hi ${business.name}, I have a question.`} />
              <DirectionsButton />
            </div>
          </div>

          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-festive">Send a message</p>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
