import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";

export const metadata: Metadata = {
  title: "Thank You | BitCorp, Inc.",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20 bg-[var(--color-surface)]">
        <div className="max-w-2xl mx-auto px-4 py-20 sm:py-28 text-center">
          <div className="bg-white rounded-2xl border border-border shadow-sm px-6 py-12 sm:p-12">
            <CheckCircle2 className="size-14 text-[var(--color-gold-ink)] mx-auto mb-5" aria-hidden="true" />
            <h1 className="text-3xl lg:text-4xl xl:text-5xl lg:leading-tight font-bold text-[var(--color-charcoal)]">Thank you for your inquiry</h1>
            <p className="mt-4 text-[var(--color-body-text)] leading-relaxed">We appreciate your interest in BitCorp. If you need immediate assistance, call our office at <a href="tel:7179255611" className="font-semibold text-[var(--color-gold-ink)] hover:underline">717-925-5611</a>.</p>
            <Link href="/" className="mt-7 inline-flex rounded-md bg-[var(--color-gold)] hover:bg-[var(--color-gold-light)] text-[var(--color-charcoal)] font-semibold px-5 py-3">Return to home</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
