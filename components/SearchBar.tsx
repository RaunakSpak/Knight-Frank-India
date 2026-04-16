"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { budgetBands, popularLocations, properties, propertyTypes } from "@/data/properties";

type FilterKey = "location" | "budget" | "type";

const filterLabels: Record<FilterKey, string> = {
  location: "Location",
  budget: "Budget",
  type: "Property type"
};

const filterOptions: Record<FilterKey, readonly string[]> = {
  location: popularLocations,
  budget: budgetBands,
  type: propertyTypes
};

export function SearchBar() {
  const [active, setActive] = useState<FilterKey | null>("location");
  const [sector, setSector] = useState<"Residential" | "Commercial">("Residential");
  const [intent, setIntent] = useState<"Buy" | "Rent" | "Invest" | "Occupy">("Buy");
  const [filters, setFilters] = useState<Record<FilterKey, string>>({
    location: "Mayfair",
    budget: "£10M+",
    type: "Penthouse"
  });

  const matchCount = useMemo(() => {
    return properties.filter((property) => {
      const locationMatch = property.location.toLowerCase().includes(filters.location.toLowerCase()) || property.region === filters.location;
      return locationMatch || property.budgetBand === filters.budget || property.type === filters.type;
    }).length;
  }, [filters]);

  return (
    <section id="search" className="sticky top-20 z-40 scroll-mt-24 border-y border-white/10 bg-obsidian/96 py-5 shadow-2xl backdrop-blur-2xl">
      <div className="luxury-shell">
        <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex gap-2">
            {(["Residential", "Commercial"] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setSector(item)}
                className={`h-10 border px-5 text-xs uppercase tracking-[0.24em] transition ${
                  sector === item ? "border-champagne bg-champagne text-obsidian" : "border-white/12 text-white/58 hover:border-white/30 hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-4 border border-white/12 sm:flex">
            {(["Buy", "Rent", "Invest", "Occupy"] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setIntent(item)}
                className={`h-10 px-3 text-[10px] uppercase tracking-[0.2em] transition sm:px-5 ${
                  intent === item ? "bg-white text-obsidian" : "text-white/54 hover:bg-white/[0.08] hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-3 lg:grid-cols-[1fr_1fr_1fr_auto]">
          {(Object.keys(filterLabels) as FilterKey[]).map((key) => (
            <div key={key} className="relative">
              <button
                type="button"
                onClick={() => setActive(active === key ? null : key)}
                className={`group flex min-h-16 w-full items-center justify-between border px-5 text-left transition ${
                  active === key ? "border-champagne bg-white/[0.06]" : "border-white/12 bg-white/[0.035] hover:border-white/30"
                }`}
                aria-expanded={active === key}
              >
                <span>
                  <span className="block text-[10px] uppercase tracking-[0.28em] text-white/42">{filterLabels[key]}</span>
                  <span className="mt-1 block text-sm text-white">{filters[key]}</span>
                </span>
                <span className={`text-champagne transition-transform duration-300 ${active === key ? "rotate-45" : ""}`}>+</span>
              </button>
            </div>
          ))}

          <button
            type="button"
            className="group flex min-h-16 items-center justify-center gap-4 bg-champagne px-7 text-xs font-semibold uppercase tracking-[0.25em] text-obsidian transition hover:bg-white"
          >
            Search
            <span className="h-px w-7 bg-obsidian transition-all group-hover:w-11" />
          </button>
        </div>

        <AnimatePresence>
          {active ? (
            <motion.div
              className="mt-3 overflow-hidden border border-white/12 bg-[#101010]"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="grid md:grid-cols-5">
                {filterOptions[active].map((option, index) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      setFilters((current) => ({ ...current, [active]: option }));
                      setActive(null);
                    }}
                    className={`flex min-h-14 items-center justify-between border-b border-white/8 px-5 text-left text-sm transition last:border-b-0 hover:bg-champagne hover:text-obsidian md:border-b-0 md:border-r md:last:border-r-0 ${
                      filters[active] === option ? "bg-champagne/14 text-champagne" : "text-white/78"
                    }`}
                  >
                    <span>{option}</span>
                    {active === "location" && index < 3 ? <span className="text-[10px] uppercase tracking-[0.2em] opacity-70">Popular</span> : null}
                  </button>
                ))}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-white/52">
          <span className="uppercase tracking-[0.24em] text-champagne">{matchCount} curated matches</span>
          <span className="hidden h-px w-8 bg-white/16 sm:block" />
          <span>
            {sector} / {intent} search with popular locations highlighted first.
          </span>
        </div>
      </div>
    </section>
  );
}
