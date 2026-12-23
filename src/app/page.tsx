import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { MarketTicker } from "@/components/sections/market-ticker";
import { NewsWatch } from "@/components/sections/news-watch";
import { About } from "@/components/sections/about";
import { Services } from "@/components/sections/services";
import { ServiceDetails } from "@/components/sections/service-details";
import { Industries } from "@/components/sections/industries";
import { Coverage } from "@/components/sections/coverage";
import { Team } from "@/components/sections/team";

import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pt-[4.5rem] lg:pt-20">
        <MarketTicker />
        <Hero />
        <section aria-label="Discuss business growth" className="bg-[var(--color-surface)] border-y border-border px-4 sm:px-6 lg:px-8 py-7 sm:py-9">
          <Link href="/contact?topic=acceleration" className="mx-auto max-w-7xl flex items-center justify-between gap-4 px-6 sm:px-8 py-6 rounded-xl bg-white border border-[var(--color-gold)]/35 shadow-sm hover:border-[var(--color-gold)] hover:shadow-md transition-all text-[var(--color-charcoal)] hover:text-[var(--color-gold-ink)]">
            <span className="text-lg sm:text-xl lg:text-2xl xl:text-[1.75rem] lg:leading-tight font-semibold">Do you want to discuss how BitCorp can Accelerate your company’s growth?</span>
            <ArrowRight className="size-6 shrink-0 text-[var(--color-gold-ink)]" aria-hidden="true" />
          </Link>
        </section>
        <NewsWatch compact />
        <About />
        <Services />
        <ServiceDetails />
        <Industries />
        <Coverage />
        <Team />

      </main>
      <Footer />
    </>
  );
}
