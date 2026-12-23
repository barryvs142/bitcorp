"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function Coverage() {
  return (
    <section id="coverage" className="py-24 bg-[var(--color-charcoal)] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[3.5rem] lg:leading-tight font-bold">
            National &amp; International Coverage
          </h2>
          <p className="mt-4 text-lg text-stone-300 max-w-2xl mx-auto">
            BitCorp has an extensive network of experienced sales &amp;
            distribution executives across key markets
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-12"
        >
          <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="/images/coverage-map.png"
              alt="BitCorp Locations — United States, Canada, Mexico, Latin America, United Kingdom, The Netherlands, China"
              width={1500}
              height={800}
              className="w-full h-auto [filter:sepia(0.88)_saturate(0.85)]"
              priority
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
