"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Property } from "@/data/properties";

type PropertyCardProps = {
  property: Property;
};

export function PropertyCard({ property }: PropertyCardProps) {
  return (
    <motion.article
      className="group overflow-hidden border border-white/10 bg-white/[0.03]"
      variants={{
        hidden: { opacity: 0, y: 36 },
        show: { opacity: 1, y: 0 }
      }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link href={`/properties/${property.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-graphite">
          <Image
            src={property.image}
            alt={`${property.title} in ${property.location}`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/10 to-transparent opacity-80" />
          <div className="absolute inset-x-5 bottom-5 translate-y-5 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <span className="inline-flex h-11 items-center justify-center bg-white px-5 text-xs font-semibold uppercase tracking-[0.25em] text-obsidian">
              View Details
            </span>
          </div>
        </div>
        <div className="p-5 md:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-champagne">{property.price}</p>
              <h3 className="mt-3 font-serif text-3xl leading-none text-white">{property.title}</h3>
            </div>
            <span className="mt-1 text-right text-xs uppercase tracking-[0.2em] text-white/42">{property.type}</span>
          </div>
          <p className="mt-4 text-sm text-white/58">{property.location}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {property.tags.map((tag) => (
              <span key={tag} className="border border-white/12 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-white/62">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
