"use client";

import { motion } from "framer-motion";
import { properties } from "@/data/properties";
import { PropertyCard } from "@/components/PropertyCard";

export function PropertyGrid() {
  return (
    <section id="properties" className="luxury-shell py-24 md:py-32">
      <div className="mb-12 grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-end">
        <div>
          <p className="text-xs uppercase tracking-[0.34em] text-champagne">Curated portfolio</p>
          <h2 className="mt-5 font-serif text-5xl leading-[0.98] text-white md:text-7xl">Residences with presence</h2>
        </div>
        <p className="max-w-xl text-base leading-8 text-white/62 md:justify-self-end">
          A focused selection of prime homes chosen for architectural quality, privacy, and long-term desirability.
        </p>
      </div>

      <motion.div
        className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        variants={{
          hidden: {},
          show: {
            transition: {
              staggerChildren: 0.11
            }
          }
        }}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
      >
        {properties.map((property) => (
          <PropertyCard key={property.slug} property={property} />
        ))}
      </motion.div>
    </section>
  );
}
