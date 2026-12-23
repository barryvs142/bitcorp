import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { Contact } from "@/components/sections/contact";

export const metadata: Metadata = {
  title: "Contact Us | BitCorp, Inc.",
  description: "Contact BitCorp to discuss business acceleration, client solutions and strategic partnerships.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Us | BitCorp, Inc.",
    description: "Connect with BitCorp to accelerate your business.",
    url: "/contact",
    type: "website",
    siteName: "BitCorp, Inc.",
  },
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ topic?: string | string[] }> }) {
  const { topic } = await searchParams;
  const initialTopic = topic === "acceleration" ? "Business acceleration services" : "General business inquiry";
  return (
    <>
      <Navbar />
      <main className="pt-[4.5rem] lg:pt-20">
        <section className="relative overflow-hidden bg-[var(--color-charcoal)] text-white">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,154,70,0.23),transparent_58%)]" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-stone-300 mb-6">
              <Link href="/" className="hover:text-[var(--color-gold-light)] transition-colors">Home</Link>
              <span aria-hidden="true" className="text-[var(--color-gold)]">/</span>
              <span aria-current="page" className="text-[var(--color-gold-light)]">Contact Us</span>
            </nav>
            <h1 className="text-4xl sm:text-5xl lg:text-[4rem] xl:text-7xl lg:leading-tight font-bold tracking-tight">Contact <span className="text-[var(--color-gold-light)]">Us</span></h1>
            <p className="mt-4 max-w-2xl text-lg text-stone-300">Ready to accelerate your business? Let&apos;s start a conversation.</p>
          </div>
        </section>
        <Contact initialTopic={initialTopic} />
      </main>
      <Footer />
    </>
  );
}
