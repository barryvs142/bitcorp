import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Accelerator Clients | BitCorp, Inc.",
  description: "Meet BitCorp's accelerator clients: PointsKash, Champion Health and SignaConnect.",
  alternates: { canonical: "/accelerator-clients" },
  openGraph: {
    title: "Accelerator Clients | BitCorp, Inc.",
    description: "Meet BitCorp's accelerator clients: PointsKash, Champion Health and SignaConnect.",
    url: "/accelerator-clients",
    type: "website",
    siteName: "BitCorp, Inc.",
  },
};

const clients = [
  {
    name: "PointsKash",
    category: "Financial Technology",
    logo: "/images/clients/pointskash.webp",
    width: 760,
    height: 189,
    description: "PointsKash connects self-service financial kiosks and retail technology with digital finance, helping bring everyday financial services closer to consumers.",
    details: "KashPoint kiosks · Retail financial technology",
    website: "https://pointskash.com/",
  },
  {
    name: "Champion Health",
    category: "Employee Health & Wellness",
    logo: "/images/clients/champion-health.png",
    width: 387,
    height: 166,
    description: "Champion Health offers the CHAMP Plan®, an employer-sponsored preventive health program designed to complement existing health coverage and support employee well-being.",
    details: "The CHAMP Plan® · Employee benefits",
    website: "https://champplan.com/",
  },
  {
    name: "SignaConnect",
    category: "Wireless Connectivity",
    logo: "/images/clients/signaconnect.jpg",
    width: 359,
    height: 65,
    description: "SignaConnect helps commercial properties deliver connected experiences through Wi-Fi network solutions, carrier enhancement and network data insights.",
    details: "Commercial Wi-Fi · Carrier enhancement",
    website: "https://signaconnect.com/",
  },
];

export default function AcceleratorClientsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-[4.5rem] lg:pt-20">
        <section className="relative overflow-hidden bg-[var(--color-charcoal)] text-white">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,154,70,0.23),transparent_58%)]" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-stone-300 mb-7">
              <Link href="/" className="hover:text-[var(--color-gold-light)] transition-colors">Home</Link>
              <span aria-hidden="true" className="text-[var(--color-gold)]">/</span>
              <span aria-current="page" className="text-[var(--color-gold-light)]">Accelerator Clients</span>
            </nav>
            <h1 className="text-4xl sm:text-5xl lg:text-[4rem] xl:text-7xl lg:leading-tight font-bold tracking-tight">
              Accelerator <span className="text-[var(--color-gold-light)]">Clients</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg sm:text-xl text-stone-300 leading-relaxed">
              Meet the companies BitCorp works with to expand market access, develop strategic relationships and accelerate business growth.
            </p>
          </div>
        </section>

        <section aria-label="Our accelerator clients" className="bg-[var(--color-surface)] py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {clients.map((client) => (
                <article key={client.name} className="flex min-w-0 flex-col overflow-hidden rounded-2xl bg-white border border-border shadow-sm">
                  <div className="flex h-44 sm:h-48 items-center justify-center bg-white px-10 py-8 border-b border-border">
                    <Image
                      src={client.logo}
                      alt={client.name + " logo"}
                      width={client.width}
                      height={client.height}
                      sizes="(min-width: 1024px) 320px, (min-width: 768px) 300px, 80vw"
                      className="max-h-28 w-full h-auto object-contain"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <p className="text-sm font-semibold text-[var(--color-gold-ink)] mb-2">{client.category}</p>
                    <h2 className="text-2xl lg:text-[1.75rem] xl:text-3xl lg:leading-tight font-bold tracking-tight text-[var(--color-charcoal)]">{client.name}</h2>
                    <p className="mt-3 text-[var(--color-body-text)] leading-relaxed">{client.description}</p>
                    <p className="mt-5 text-sm font-medium text-[var(--color-charcoal)]">{client.details}</p>
                    <div className="mt-auto pt-7">
                      <a href={client.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-[var(--color-gold-ink)] hover:text-[var(--color-charcoal)] underline-offset-4 hover:underline" aria-label={"Visit " + client.name + " website (opens in a new tab)"}>
                        Visit website <ArrowUpRight className="size-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 rounded-2xl border border-[var(--color-gold)]/30 bg-white p-6 sm:p-8">
              <div>
                <h2 className="text-2xl lg:text-[1.75rem] xl:text-3xl lg:leading-tight font-bold text-[var(--color-charcoal)]">Interested in one of our clients&apos; solutions?</h2>
                <p className="mt-2 text-[var(--color-body-text)]">Connect with BitCorp to discuss opportunities and learn how we can help.</p>
              </div>
              <Button asChild size="lg" className="w-full sm:w-auto bg-[var(--color-gold)] hover:bg-[var(--color-gold-light)] text-[var(--color-charcoal)] font-semibold px-6 py-6">
                <a href="/contact">Contact BitCorp <ArrowRight className="size-4" aria-hidden="true" /></a>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
