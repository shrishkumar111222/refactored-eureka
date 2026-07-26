import type { Metadata, Viewport } from "next";
import { Baloo_2, Inter } from "next/font/google";
import { business } from "@/config/business";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import "./globals.css";

const display = Baloo_2({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  // This showcase is hosted on GitHub Pages; swap to the client's real
  // production domain when this goes live under its own name.
  metadataBase: new URL("https://shrishkumar111222.github.io/refactored-eureka/"),
  title: {
    default: `${business.name} — Gifts & Hampers in ${business.city}`,
    template: `%s — ${business.name}`,
  },
  description: `${business.tagline || "Gift hampers, flowers and festive décor"} in ${business.city}, ${business.state}.`,
  openGraph: {
    title: `${business.name} — Gifts & Hampers in ${business.city}`,
    description: `${business.tagline || "Gift hampers, flowers and festive décor"} in ${business.city}, ${business.state}.`,
    locale: "en_IN",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F59E1B",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "GiftShop",
    name: business.name,
    telephone: business.phoneE164,
    email: business.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address,
      addressLocality: business.city,
      addressRegion: business.state,
    },
    openingHoursSpecification: business.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: h.time.split("–")[0]?.trim(),
      closes: h.time.split("–")[1]?.trim(),
    })),
    url: business.mapsUrl,
  };

  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-maroon focus:px-4 focus:py-2 focus:text-cream"
        >
          Skip to content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
