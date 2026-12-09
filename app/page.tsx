import type { Metadata } from "next";

import { BeyondNails } from "@/components/home/BeyondNails";
import { Family } from "@/components/home/Family";
import { Hero } from "@/components/home/Hero";
import { MotionObserver } from "@/components/home/MotionObserver";
import { NailArt } from "@/components/home/NailArt";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { Careers } from "@/components/sections/Careers";
import { business } from "@/lib/config/salonData";
import { seoFacts } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: `Nail Salon in Algonquin, IL | ${business.name} · Walk-ins Welcome`,
  },
  description: `Family-owned nail salon in Algonquin, IL. Pedicures from $${seoFacts.pediFrom}, manicures from $${seoFacts.maniFrom}, gel, acrylic, dip and custom nail art. ${seoFacts.openLine}, walk-ins welcome. Book online or call ${business.phone}.`,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <BeyondNails />
      <NailArt />
      <Family />
      <ReviewsSection />
      <Careers />
      <MotionObserver />
    </>
  );
}
