"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/logo";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navLinks } from "@/lib/data";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[var(--color-charcoal)]/95 backdrop-blur-sm border-b border-[var(--color-gold)]/25 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[4.5rem] lg:h-20 items-center justify-between gap-4">
          <Link href="/" className="flex shrink-0 items-center" aria-label="BitCorp home" onClick={() => setMobileOpen(false)}>
            <Logo width={136} className="h-[3.85rem] lg:h-[4.15rem] w-auto object-contain" priority />
          </Link>

          <div className="hidden xl:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={link.href === pathname ? "page" : undefined}
                className={`px-2.5 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${link.href === pathname ? "text-[var(--color-gold-light)] bg-white/10" : "text-stone-200 hover:text-[var(--color-gold-light)] hover:bg-white/10"}`}
              >
                {link.label}
              </Link>
            ))}
            <Button asChild className="ml-3 bg-[var(--color-gold)] hover:bg-[var(--color-gold-light)] text-[var(--color-charcoal)] font-semibold">
              <Link href="/#contact">Contact Us</Link>
            </Button>
          </div>

          <button
            className="xl:hidden p-2 rounded-md hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-[var(--color-gold-light)]"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-navigation" className="xl:hidden border-t border-[var(--color-gold)]/25 bg-[var(--color-charcoal)]">
          <div className="px-4 py-3 space-y-1 max-h-[calc(100dvh-5rem)] overflow-y-auto">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                aria-current={link.href === pathname ? "page" : undefined}
                className={`block px-3 py-2 text-base font-medium rounded-md ${link.href === pathname ? "text-[var(--color-gold-light)] bg-white/10" : "text-stone-200 hover:text-[var(--color-gold-light)] hover:bg-white/10"}`}
              >
                {link.label}
              </Link>
            ))}
            <Button asChild className="w-full mt-2 bg-[var(--color-gold)] hover:bg-[var(--color-gold-light)] text-[var(--color-charcoal)] font-semibold">
              <Link href="/#contact" onClick={() => setMobileOpen(false)}>Contact Us</Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
