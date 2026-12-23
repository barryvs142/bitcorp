import Link from "next/link";
import { Logo } from "@/components/logo";
import { navLinks } from "@/lib/data";

export function Footer() {
  return (
    <footer id="contact" className="bg-[var(--color-charcoal)] text-stone-300 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-3">
            <Logo width={188} className="h-auto w-44" />
            <p className="text-sm text-stone-400">
              6 S. Broad Street, Lititz, PA 17543
            </p>
            <a className="text-sm text-stone-300 hover:text-[var(--color-gold-light)]" href="tel:7179255611">717-925-5611</a>
            <Link href="/contact" className="text-sm font-semibold text-[var(--color-gold-light)] hover:text-white">Contact Us</Link>
          </div>

          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-stone-400 hover:text-[var(--color-gold-light)] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 text-center">
          <p className="text-sm text-stone-400">
            &copy; {new Date().getFullYear()} BitCorp, Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
