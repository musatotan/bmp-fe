"use client";

import { HeroSection, PayLaterSection } from "@/components/features";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-brand-white -mt-40 pt-40">
      <HeroSection />
      <PayLaterSection />
    </div>
  );
}
