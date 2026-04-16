"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { budgetBands, popularLocations, properties, propertyTypes } from "@/data/properties";

export function RecommendationFlow() {
  const [step, setStep] = useState<1 | 2>(1);
  const [location, setLocation] = useState("Belgravia");
  const [budget, setBudget] = useState<(typeof budgetBands)[number]>("£10M+");
  const [type, setType] = useState<(typeof propertyTypes)[number]>("Townhouse");

  const recommendations = useMemo(() => {
    const scored = properties
      .map((property) => {
        let score = 0;
        if (property.location.toLowerCase().includes(location.toLowerCase()) || property.region === location) score += 3;
        if (property.budgetBand === budget) score += 2;
        if (property.type === type) score += 2;
        return { property, score };
      })
      .sort((a, b) => b.score - a.score);

    return scored.slice(0, 3).map(({ property }) => property);
  }, [budget, location, type]);

  return (
    <section id="recommend" className="border-y border-white/10 bg-white/[0.035] py-24 md:py-32">
      <div className="luxury-shell">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="lg:sticky lg:top-32">
            <p className="text-xs uppercase tracking-[0.34em] text-champagne">Property recommendation flow</p>
            <h2 className="mt-5 font-serif text-5xl leading-[0.98] text-white md:text-7xl">From preference to private shortlist</h2>
            <p className="mt-7 max-w-lg text-base leading-8 text-white/62">
              A simple two-step advisory interaction that feels personal, high-touch, and conversion focused.
            </p>
          </div>

          <div className="glass-panel p-5 md:p-7">
            <div className="mb-7 flex items-center gap-3">
              {[1, 2].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setStep(item as 1 | 2)}
                  className={`h-10 flex-1 border text-xs uppercase tracking-[0.24em] transition ${
                    step === item ? "border-champagne bg-champagne text-obsidian" : "border-white/12 text-white/48 hover:text-white"
                  }`}
                >
                  Step {item}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {step === 1 ? (
                <motion.div
                  key="preferences"
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.34 }}
                >
                  <h3 className="font-serif text-4xl text-white">Tell us what feels right</h3>
                  <div className="mt-7 grid gap-5">
                    <FlowSelect label="Preferred location" value={location} options={popularLocations} onChange={setLocation} />
                    <FlowSelect label="Investment range" value={budget} options={budgetBands} onChange={(value) => setBudget(value as typeof budget)} />
                    <FlowSelect label="Property style" value={type} options={propertyTypes} onChange={(value) => setType(value as typeof type)} />
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="mt-8 h-14 w-full bg-white text-xs font-semibold uppercase tracking-[0.28em] text-obsidian transition hover:bg-champagne"
                  >
                    Show Curated Results
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.34 }}
                >
                  <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.28em] text-champagne">Your shortlist</p>
                      <h3 className="mt-2 font-serif text-4xl text-white">Curated results</h3>
                    </div>
                    <button type="button" onClick={() => setStep(1)} className="text-left text-xs uppercase tracking-[0.24em] text-white/54 transition hover:text-champagne">
                      Refine preferences
                    </button>
                  </div>

                  <div className="mt-7 grid gap-4">
                    {recommendations.map((property, index) => (
                      <Link
                        key={property.slug}
                        href={`/properties/${property.slug}`}
                        className="group grid gap-4 border border-white/10 bg-obsidian/70 p-3 transition hover:border-champagne/70 md:grid-cols-[160px_1fr]"
                      >
                        <div className="relative aspect-[16/11] overflow-hidden bg-graphite md:aspect-auto">
                          <Image
                            src={property.image}
                            alt={property.title}
                            fill
                            sizes="160px"
                            className="object-cover transition duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="flex flex-col justify-between p-1">
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.24em] text-champagne">Match {index + 1}</p>
                            <h4 className="mt-2 font-serif text-3xl leading-none text-white">{property.title}</h4>
                            <p className="mt-3 text-sm text-white/58">{property.location}</p>
                          </div>
                          <p className="mt-4 text-xs uppercase tracking-[0.22em] text-white/48">{property.price}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

type FlowSelectProps = {
  label: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
};

function FlowSelect({ label, value, options, onChange }: FlowSelectProps) {
  return (
    <label className="block">
      <span className="text-[10px] uppercase tracking-[0.28em] text-white/44">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 h-14 w-full border border-white/12 bg-white/[0.04] px-4 text-sm text-white outline-none transition focus:border-champagne"
      >
        {options.map((option) => (
          <option key={option} value={option} className="bg-obsidian text-white">
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
