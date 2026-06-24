"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { RevealFooter } from "@/components/layout/RevealFooter";
import { ContactModal } from "@/components/layout/ContactModal";
import { ArcSeam } from "@/components/ui/ArcSeam";
import { Hero } from "@/components/sections/Hero";
import { LogoTicker } from "@/components/sections/LogoTicker";
import { TrustSection } from "@/components/sections/TrustSection";
import { WhyPR } from "@/components/sections/WhyPR";
import { AIPowered } from "@/components/sections/AIPowered";
import { DistributionStory } from "@/components/sections/DistributionStory";
import { Industries } from "@/components/sections/Industries";
import { Testimonials } from "@/components/sections/Testimonials";
import { Offers } from "@/components/sections/Offers";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  const [contactOpen, setContactOpen] = useState(false);
  const openContact = () => setContactOpen(true);

  return (
    <main className="min-h-screen overflow-x-clip">
      <Navbar onQuoteClick={openContact} />
      <RevealFooter footer={<Footer />}>
        <Hero onQuoteClick={openContact} />
        <LogoTicker />
        <TrustSection />
        <ArcSeam color="#f5f5f5" />
        <WhyPR />
        <AIPowered />
        <ArcSeam color="#f5f5f5" />
        <DistributionStory />
        <Industries />
        <Testimonials />
        <Offers />
        <FAQ />
        <FinalCTA onContactClick={openContact} />
      </RevealFooter>
      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "NewsReach",
            url: "https://newsreach.in",
            description:
              "India's premier press release distribution and PR platform.",
            areaServed: "IN",
            serviceType: "Press Release Distribution",
          }),
        }}
      />
    </main>
  );
}
