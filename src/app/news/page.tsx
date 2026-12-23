import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { NewsWatch } from "@/components/sections/news-watch";

export const metadata: Metadata = {
  title: "News & Insights | BitCorp, Inc.",
  description: "Follow FinTech, MedTech and information & communications technology news, plus updates about BitCorp and its accelerator clients.",
  alternates: { canonical: "/news" },
};

export default function NewsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-[4.5rem] lg:pt-20">
        <section className="bg-[var(--color-charcoal)] text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-stone-300 mb-5">
              <Link href="/" className="hover:text-[var(--color-gold-light)]">Home</Link><span aria-hidden="true">/</span><span aria-current="page" className="text-[var(--color-gold-light)]">News &amp; Insights</span>
            </nav>
            <h1 className="text-4xl sm:text-5xl lg:text-[4rem] xl:text-7xl lg:leading-tight font-bold tracking-tight">News &amp; <span className="text-[var(--color-gold-light)]">Insights</span></h1>
            <p className="text-stone-300 text-lg mt-4 max-w-2xl">Market developments and company coverage, in one place.</p>
          </div>
        </section>
        <NewsWatch />
      </main>
      <Footer />
    </>
  );
}
