import Link from "next/link";
import { AnimatedSection } from "@/components/AnimatedSection";

const services = [
  {
    title: "Residential Property",
    text: "Prime homes, new developments, resale, leasing, and international property opportunities.",
    href: "#properties"
  },
  {
    title: "Commercial Advisory",
    text: "Occupier strategy, capital markets, valuation, industrial, logistics, retail, and project services.",
    href: "#search"
  },
  {
    title: "Insights and Research",
    text: "Market intelligence, reports, and wealth-led property perspectives for informed decisions.",
    href: "#insights"
  }
];

export function ServiceGateway() {
  return (
    <AnimatedSection id="services" className="border-y border-white/10 bg-white/[0.035] py-20 md:py-28">
      <div className="luxury-shell">
        <div className="mb-12 grid gap-8 md:grid-cols-[0.95fr_1.05fr] md:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.34em] text-champagne">Services</p>
            <h2 className="mt-5 font-serif text-5xl leading-[0.98] text-white md:text-7xl">One front door for every property ambition</h2>
          </div>
          <p className="text-base leading-8 text-white/62">
            Knight Frank&apos;s current site separates residential, commercial, experts, and insights. This redesign makes those pathways feel intentional, premium, and easy to act on.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {services.map((service) => (
            <Link key={service.title} href={service.href} className="group border border-white/10 bg-obsidian/72 p-6 transition hover:border-champagne/70 hover:bg-obsidian">
              <span className="mb-12 block h-px w-12 bg-champagne transition-all group-hover:w-20" />
              <h3 className="font-serif text-3xl leading-none text-white">{service.title}</h3>
              <p className="mt-5 text-sm leading-7 text-white/58">{service.text}</p>
            </Link>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
