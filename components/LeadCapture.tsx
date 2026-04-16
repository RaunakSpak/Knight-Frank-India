"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { popularLocations } from "@/data/properties";

export function LeadCapture() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
        <button
          type="button"
          aria-label="Open quick contact"
          className="grid h-12 w-12 place-items-center rounded-full border border-emerald-300/40 bg-emerald-500/16 text-white shadow-2xl backdrop-blur-xl transition hover:bg-emerald-500/28"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12.04 3.5A8.43 8.43 0 0 0 4.8 16.27L4 20.5l4.12-.95A8.42 8.42 0 1 0 12.04 3.5Zm4.95 11.9c-.2.56-1.12 1.05-1.56 1.1-.4.06-.91.09-1.47-.09-.34-.1-.78-.25-1.35-.5-2.37-1.03-3.92-3.43-4.04-3.59-.12-.15-.96-1.28-.96-2.44s.6-1.73.82-1.97c.2-.23.45-.29.6-.29h.43c.14.01.33-.05.52.4.2.47.66 1.62.72 1.74.06.12.1.27.02.43-.08.15-.12.25-.24.39-.12.14-.25.31-.36.42-.12.12-.25.26-.1.5.14.23.63 1.04 1.35 1.69.93.83 1.71 1.09 1.95 1.21.24.12.38.1.52-.06.15-.18.6-.7.76-.94.16-.24.32-.2.54-.12.23.08 1.43.67 1.67.8.25.12.41.18.47.28.06.1.06.6-.14 1.15Z"
            />
          </svg>
        </button>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group h-14 border border-champagne/60 bg-obsidian/86 px-5 text-xs font-semibold uppercase tracking-[0.24em] text-white shadow-gold backdrop-blur-xl transition hover:bg-champagne hover:text-obsidian"
        >
          Talk to an Advisor
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[60] grid place-items-center bg-obsidian/78 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Talk to an Advisor"
              className="glass-panel w-full max-w-xl p-6 md:p-8"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.28 }}
            >
              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.32em] text-champagne">Knight Frank private consultation</p>
                  <h2 className="mt-3 font-serif text-5xl leading-none text-white">Speak with an advisor</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close advisor form"
                  className="grid h-10 w-10 shrink-0 place-items-center border border-white/12 text-white/70 transition hover:border-champagne hover:text-champagne"
                >
                  x
                </button>
              </div>

              <form className="mt-8 grid gap-4">
                <label className="block">
                  <span className="text-[10px] uppercase tracking-[0.28em] text-white/44">Name</span>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="mt-2 h-14 w-full border border-white/12 bg-white/[0.04] px-4 text-sm text-white outline-none transition placeholder:text-white/28 focus:border-champagne"
                  />
                </label>
                <label className="block">
                  <span className="text-[10px] uppercase tracking-[0.28em] text-white/44">Budget</span>
                  <input
                    type="text"
                    placeholder="£5M-£10M"
                    className="mt-2 h-14 w-full border border-white/12 bg-white/[0.04] px-4 text-sm text-white outline-none transition placeholder:text-white/28 focus:border-champagne"
                  />
                </label>
                <label className="block">
                  <span className="text-[10px] uppercase tracking-[0.28em] text-white/44">Preferred location</span>
                  <select className="mt-2 h-14 w-full border border-white/12 bg-white/[0.04] px-4 text-sm text-white outline-none transition focus:border-champagne">
                    {popularLocations.map((location) => (
                      <option key={location} className="bg-obsidian text-white">
                        {location}
                      </option>
                    ))}
                  </select>
                </label>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="mt-3 h-14 bg-champagne text-xs font-semibold uppercase tracking-[0.28em] text-obsidian transition hover:bg-white"
                >
                  Request Private Call
                </button>
              </form>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
