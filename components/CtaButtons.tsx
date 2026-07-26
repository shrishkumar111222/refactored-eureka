import { buildTelLink, buildWhatsAppLink } from "@/lib/whatsapp";
import { business } from "@/config/business";
import { cx } from "@/lib/utils";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.87.5 3.62 1.4 5.13L2 22l5.13-1.5a9.9 9.9 0 0 0 4.91 1.3h.01c5.46 0 9.9-4.45 9.9-9.9C21.95 6.45 17.5 2 12.04 2Zm0 18.02a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.05.89.9-2.98-.19-.3a8.06 8.06 0 0 1-1.24-4.4c0-4.47 3.64-8.1 8.1-8.1 4.46 0 8.1 3.63 8.1 8.1 0 4.46-3.64 8.1-8.19 8.1Zm4.44-6.06c-.24-.12-1.44-.71-1.66-.79-.22-.08-.39-.12-.55.12-.16.24-.63.79-.78.95-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.44-1.34-1.68-.14-.24-.02-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.32-.75-1.81-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M6.6 10.8c1.4 2.7 3.6 4.9 6.3 6.3l2.1-2.1c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.6c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.4 0 .8-.3 1.1L6.6 10.8Z" />
    </svg>
  );
}

export function WhatsAppButton({
  message,
  className,
  children = "Order on WhatsApp",
}: {
  message: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <a
      href={buildWhatsAppLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cx(
        "group inline-flex items-center justify-center gap-2 rounded-full bg-leaf px-6 py-3 font-semibold text-cream shadow-warm transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon",
        className
      )}
    >
      <WhatsAppIcon />
      {children}
    </a>
  );
}

export function CallButton({
  className,
  children = "Call Now",
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <a
      href={buildTelLink()}
      className={cx(
        "inline-flex items-center justify-center gap-2 rounded-full border-2 border-maroon px-6 py-3 font-semibold text-maroon transition hover:bg-maroon hover:text-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon",
        className
      )}
    >
      <PhoneIcon />
      {children}
    </a>
  );
}

export function DirectionsButton({ className }: { className?: string }) {
  return (
    <a
      href={business.mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cx(
        "inline-flex items-center justify-center gap-2 rounded-full border-2 border-maroon/30 px-6 py-3 font-semibold text-maroon transition hover:border-maroon focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon",
        className
      )}
    >
      Get Directions
    </a>
  );
}
