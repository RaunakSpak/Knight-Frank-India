import { AnimatedSection } from "@/components/AnimatedSection";

const proofPoints = [
  ["130+", "Years of global property advisory heritage"],
  ["600+", "Offices across the international network"],
  ["20,000+", "People sharing market knowledge worldwide"],
  ["30+", "Years shaping real estate conversations in India"]
];

export function BrandTrust() {
  return (
    <AnimatedSection id="why" className="luxury-shell scroll-mt-28 py-20 md:py-28">
      <div className="grid gap-12 lg:grid-cols-[0.86fr_1.14fr] lg:items-end">
        <div>
          <p className="text-xs uppercase tracking-[0.34em] text-champagne">Why Knight Frank India?</p>
          <h2 className="mt-5 font-serif text-5xl leading-[0.98] text-white md:text-7xl">Global reach, locally expert</h2>
        </div>
        <p className="max-w-2xl text-base leading-8 text-white/62 lg:justify-self-end">
          The new experience keeps the trusted consultancy foundation, but gives affluent buyers a calmer, sharper path from search to advisory.
        </p>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {proofPoints.map(([value, label]) => (
          <div key={label} className="border-t border-white/12 pt-6">
            <p className="font-serif text-4xl leading-none text-white md:text-5xl">{value}</p>
            <p className="mt-4 text-xs uppercase tracking-[0.22em] leading-5 text-white/46">{label}</p>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
}
