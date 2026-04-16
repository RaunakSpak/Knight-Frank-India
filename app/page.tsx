import { AnimatedSection } from "@/components/AnimatedSection";
import { BrandTrust } from "@/components/BrandTrust";
import { Hero } from "@/components/Hero";
import { PropertyGrid } from "@/components/PropertyGrid";
import { RecommendationFlow } from "@/components/RecommendationFlow";
import { SearchBar } from "@/components/SearchBar";
import { ServiceGateway } from "@/components/ServiceGateway";

export default function Home() {
  return (
    <main>
      <Hero />
      <SearchBar />
      <BrandTrust />
      <ServiceGateway />
      <PropertyGrid />
      <AnimatedSection id="insights" className="luxury-shell scroll-mt-28 pb-24 md:pb-32">
        <div className="grid gap-10 border-y border-white/10 py-16 md:grid-cols-[0.9fr_1.1fr] md:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.34em] text-champagne">Insights</p>
            <h2 className="mt-5 font-serif text-5xl leading-[0.98] text-white md:text-7xl">Market intelligence with a private-client lens</h2>
          </div>
          <p className="text-base leading-8 text-white/62">
            The current Knight Frank India experience gives research and publications a strong role. This demo brings that trust signal into the buying journey with a quieter, conversion-led presentation.
          </p>
        </div>
      </AnimatedSection>
      <RecommendationFlow />
    </main>
  );
}
