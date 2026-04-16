"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

type PropertyGalleryProps = {
  title: string;
  location: string;
  images: string[];
};

export function PropertyGallery({ title, location, images }: PropertyGalleryProps) {
  const [active, setActive] = useState(0);

  return (
    <section className="relative min-h-screen overflow-hidden bg-obsidian">
      <AnimatePresence mode="wait">
        <motion.div
          key={images[active]}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image src={images[active]} alt={`${title} gallery image ${active + 1}`} fill priority sizes="100vw" className="object-cover" />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/28 to-obsidian/35" />

      <div className="luxury-shell relative z-10 flex min-h-screen flex-col justify-end pb-12 pt-28">
        <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
          <p className="text-xs uppercase tracking-[0.34em] text-champagne">{location}</p>
          <h1 className="mt-5 max-w-5xl font-serif text-6xl leading-[0.92] text-white md:text-8xl">{title}</h1>
        </motion.div>

        <div className="mt-10 flex gap-3 overflow-x-auto pb-2 no-scrollbar">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setActive(index)}
              className={`relative h-20 w-32 shrink-0 overflow-hidden border transition md:h-24 md:w-40 ${
                active === index ? "border-champagne" : "border-white/18 opacity-70 hover:opacity-100"
              }`}
              aria-label={`Show gallery image ${index + 1}`}
            >
              <Image src={image} alt="" fill sizes="160px" className="object-cover" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
