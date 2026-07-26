import type { Metadata } from "next";
import { business } from "@/config/business";
import { Hero } from "@/components/Hero";
import { OccasionCatalogue } from "@/components/OccasionCatalogue";
import { CategoryGrid } from "@/components/CategoryGrid";
import { HamperBuilder } from "@/components/HamperBuilder";
import { BestsellersRail } from "@/components/BestsellersRail";
import { FlowersBlock } from "@/components/FlowersBlock";
import { CorporateGifting } from "@/components/CorporateGifting";
import { VisitStore } from "@/components/VisitStore";
import { Gallery } from "@/components/Gallery";
import { FAQ } from "@/components/FAQ";
import { MarigoldDivider } from "@/components/MarigoldDivider";

export const metadata: Metadata = {
  title: `${business.name} — Gifts & Hampers in ${business.city}`,
  description: `${business.tagline || "Gift hampers, flowers and festive décor"} in ${business.city}, ${business.state}. Order on WhatsApp or call ${business.phoneDisplay}.`,
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <MarigoldDivider />
      <OccasionCatalogue />
      <CategoryGrid />
      <HamperBuilder />
      <BestsellersRail />
      <MarigoldDivider flip />
      <FlowersBlock />
      <CorporateGifting />
      <VisitStore />
      <Gallery />
      <FAQ />
    </>
  );
}
