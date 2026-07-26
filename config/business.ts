/**
 * Single source of truth for every business-specific fact on the site.
 * Swap the values below to re-skin the entire build for a different shop —
 * no other file should contain a hard-coded business detail.
 *
 * Fields marked `{{TODO: confirm with client}}` are placeholders used only
 * so the showcase renders; they are not real claims and must be replaced
 * with confirmed facts (or removed) before this ever goes live.
 */

export interface BusinessHours {
  days: string; // e.g. "Mon – Sun"
  time: string; // e.g. "10:00 AM – 9:00 PM"
}

export interface SocialLink {
  label: string;
  href: string;
}

export const business = {
  name: "Utsav Gifts & Hampers", // {{TODO: confirm with client}}
  legalName: "Utsav Gifts & Hampers",
  tagline: "Festive gifting for every occasion", // {{TODO: confirm with client}}
  devanagariName: "उत्सव", // identity cue only, matches "Utsav"

  city: "Your City", // {{TODO: confirm with client}}
  state: "Your State", // {{TODO: confirm with client}}
  address: "{{TODO: confirm with client — full street address}}",

  // Placeholder E.164 number — replace with the shop's real WhatsApp number.
  phoneE164: "+910000000000", // {{TODO: confirm with client}}
  phoneDisplay: "+91 00000 00000", // {{TODO: confirm with client}}
  email: "hello@example.com", // {{TODO: confirm with client}}

  mapsUrl: "https://maps.google.com/?q={{TODO: confirm with client}}",
  mapsEmbedUrl: "https://maps.google.com/maps?q={{TODO: confirm with client}}&output=embed",

  // Google rating intentionally omitted — no review data was supplied.
  // If/when the client provides it, add: rating: number, reviewCount: number
  rating: null as { value: number; count: number } | null,

  hours: [
    { days: "Mon – Sat", time: "10:00 AM – 9:00 PM" }, // {{TODO: confirm with client}}
    { days: "Sunday", time: "11:00 AM – 6:00 PM" }, // {{TODO: confirm with client}}
  ] as BusinessHours[],

  // Only list channels the business actually confirms it uses.
  socials: [] as SocialLink[],

  // Confirmed-service flags — keep false until the client confirms.
  offersDelivery: false, // {{TODO: confirm with client}}
  offersSameDayFlowers: false, // {{TODO: confirm with client}}
  offersStorePickup: true,

  categoryList: [
    "Gift Hampers",
    "Fresh Flowers",
    "Chocolates & Sweets",
    "Rakhi & Festive Décor",
    "Wedding Gifting",
    "Corporate Gifts",
    "Personalised Gifts",
    "Puja & Festive Essentials",
  ],
} as const;

export type Business = typeof business;
