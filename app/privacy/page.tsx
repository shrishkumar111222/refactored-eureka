import type { Metadata } from "next";
import { business } from "@/config/business";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${business.name}.`,
};

export default function PrivacyPage() {
  return (
    <section className="py-14">
      <div className="mx-auto max-w-3xl px-4">
        <SectionHeading eyebrow="Legal" title="Privacy policy" />
        <div className="mt-8 space-y-6 text-ink/80">
          <p>
            This page is a placeholder template. {business.legalName} should replace it with a policy
            reviewed against how the business actually collects and uses information — for example,
            details submitted through the WhatsApp enquiry, contact and corporate gifting forms on
            this site.
          </p>
          <div>
            <h2 className="font-display text-lg font-semibold text-maroon">Information we collect</h2>
            <p className="mt-2">
              When you contact us through this website, the details you enter (such as your name, phone
              number and message) are sent directly to our WhatsApp number and are not stored on this
              website or any server we operate.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-maroon">How we use it</h2>
            <p className="mt-2">
              We use the information you share only to respond to your enquiry or order.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-maroon">Contact</h2>
            <p className="mt-2">
              Questions about this policy can be sent to{" "}
              <a href={`mailto:${business.email}`} className="text-festive hover:underline">
                {business.email}
              </a>
              .
            </p>
          </div>
          <p className="text-sm text-ink/60">
            {"{{TODO: confirm with client — have this policy reviewed before publishing live.}}"}
          </p>
        </div>
      </div>
    </section>
  );
}
