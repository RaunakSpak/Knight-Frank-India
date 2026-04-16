"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 150]);
  const opacity = useTransform(scrollY, [0, 560], [1, 0.18]);

  return (
    <section className="relative min-h-screen overflow-hidden">
      <motion.div className="absolute inset-0" style={{ y }}>
        <Image
          src="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=2400&q=90"
          alt="Cinematic luxury residence exterior at dusk"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,11,11,0.92)_0%,rgba(11,11,11,0.55)_45%,rgba(11,11,11,0.26)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_62%_36%,rgba(201,169,110,0.16),transparent_30rem)]" />

      <motion.div className="luxury-shell relative z-10 flex min-h-screen items-center pb-16 pt-28" style={{ opacity }}>
        <div className="max-w-4xl">
          <motion.div
            className="mb-8 flex items-center gap-4"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="h-px w-14 bg-champagne" />
            <span className="text-xs uppercase tracking-[0.38em] text-champagne">Knight Frank India reimagined</span>
          </motion.div>

          <motion.h1
            className="font-serif text-[clamp(3.75rem,10vw,8.2rem)] font-normal leading-[0.94] tracking-normal text-white"
            initial={{ opacity: 0, y: 38 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            Find Your Dream Property, Effortlessly
          </motion.h1>

          <motion.p
            className="mt-7 max-w-2xl text-lg leading-8 text-white/76 md:text-2xl"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            Curated luxury homes tailored to you
          </motion.p>

          <motion.div
            className="mt-11 flex flex-col gap-4 sm:flex-row sm:items-center"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              href="#properties"
              className="group inline-flex h-14 items-center justify-center gap-4 bg-white px-7 text-xs font-semibold uppercase tracking-[0.28em] text-obsidian transition hover:bg-champagne"
            >
              Explore Properties
              <span className="h-px w-8 bg-obsidian transition-all group-hover:w-12" />
            </Link>
            <span className="text-sm text-white/58">Residential and commercial advisory, elevated for modern clients</span>
          </motion.div>
        </div>
      </motion.div>

      <div className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 text-[10px] uppercase tracking-[0.34em] text-white/52 md:flex">
        <span>Scroll</span>
        <span className="h-14 w-px bg-gradient-to-b from-champagne to-transparent" />
      </div>
    </section>
  );
}
