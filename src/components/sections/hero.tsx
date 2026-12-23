"use client";

import { motion } from "framer-motion";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[calc(100svh-13rem)] lg:min-h-[calc(100svh-11.5rem)] flex items-center justify-center overflow-hidden bg-[var(--color-charcoal)]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,154,70,0.20),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(154,112,45,0.12),transparent_55%)]" />

      <div className="relative z-10 mx-auto max-w-4xl lg:max-w-6xl px-4 sm:px-6 lg:px-8 text-center py-12 lg:py-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-8"
        >
          <Logo iconOnly width={184} className="w-36 sm:w-44 h-auto drop-shadow-lg" priority />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-4xl sm:text-5xl lg:text-[5.25rem] xl:text-[5.75rem] lg:leading-[1.06] font-bold text-white tracking-tight">
            Accelerating{" "}
            <span className="text-[var(--color-gold-light)]">YOUR</span>{" "}
            Business
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-6 text-lg sm:text-xl text-stone-300 max-w-2xl mx-auto leading-relaxed"
        >
          From the moment we are engaged, BitCorp helps you identify your most
          critical sales drivers and injects our professional network to
          accelerate your business and reach your goals faster.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button
            asChild
            size="lg"
            className="bg-[var(--color-gold)] hover:bg-[var(--color-gold-light)] text-[var(--color-charcoal)] font-semibold text-lg px-8 py-6"
          >
            <a href="/contact">Get Started</a>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-[var(--color-gold)] bg-transparent text-[var(--color-gold-light)] hover:bg-[var(--color-gold)]/10 hover:text-[var(--color-gold-light)] text-lg px-8 py-6"
          >
            <a href="#about">Learn More</a>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-12"
        >
          <a
            href="#about"
            aria-label="Scroll to About BitCorp"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-stone-500 text-stone-400 hover:text-white hover:border-white transition-colors animate-bounce"
          >
            <ArrowDown className="h-5 w-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
