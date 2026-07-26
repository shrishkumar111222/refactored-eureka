import Link from "next/link";
import { WhatsAppButton } from "@/components/CtaButtons";
import { business } from "@/config/business";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-20 text-center">
      <span className="text-6xl" aria-hidden="true">
        🎁💨
      </span>
      <h1 className="mt-6 font-display text-3xl font-bold text-maroon">
        Looks like this gift went to the wrong address
      </h1>
      <p className="mt-3 max-w-md text-ink/70">
        The page you&apos;re looking for doesn&apos;t exist. Let&apos;s get you back to the shop.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-full border-2 border-maroon px-6 py-3 font-semibold text-maroon transition hover:bg-maroon hover:text-cream"
        >
          Back to home
        </Link>
        <WhatsAppButton message={`Hi ${business.name}, I couldn't find a page on your website.`}>
          Ask us on WhatsApp
        </WhatsAppButton>
      </div>
    </section>
  );
}
