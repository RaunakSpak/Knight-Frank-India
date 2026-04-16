import { notFound } from "next/navigation";
import { AnimatedSection } from "@/components/AnimatedSection";
import { PropertyGallery } from "@/components/PropertyGallery";
import { properties } from "@/data/properties";

type PropertyPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return properties.map((property) => ({
    slug: property.slug
  }));
}

export async function generateMetadata({ params }: PropertyPageProps) {
  const { slug } = await params;
  const property = properties.find((item) => item.slug === slug);

  if (!property) {
    return {
      title: "Property Not Found | Knight Frank India"
    };
  }

  return {
    title: `${property.title} | Knight Frank India`,
    description: property.summary
  };
}

export default async function PropertyPage({ params }: PropertyPageProps) {
  const { slug } = await params;
  const property = properties.find((item) => item.slug === slug);

  if (!property) {
    notFound();
  }

  return (
    <main>
      <PropertyGallery title={property.title} location={property.location} images={property.gallery} />

      <AnimatedSection className="luxury-shell grid gap-12 py-20 md:grid-cols-[0.75fr_1.25fr] md:py-28">
        <div>
          <p className="text-xs uppercase tracking-[0.34em] text-champagne">Overview</p>
          <h2 className="mt-5 font-serif text-5xl leading-none text-white md:text-6xl">{property.price}</h2>
          <p className="mt-5 text-sm uppercase tracking-[0.24em] text-white/44">{property.type}</p>
        </div>
        <div>
          <p className="font-serif text-4xl leading-tight text-white md:text-5xl">{property.summary}</p>
          <p className="mt-8 text-lg leading-9 text-white/62">{property.advisorNote}</p>
        </div>
      </AnimatedSection>

      <AnimatedSection className="border-y border-white/10 bg-white/[0.035] py-20 md:py-28">
        <div className="luxury-shell grid gap-12 md:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.34em] text-champagne">Features</p>
            <h2 className="mt-5 font-serif text-5xl leading-[0.98] text-white md:text-7xl">Designed around a private rhythm</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {property.features.map((feature) => (
              <div key={feature} className="border border-white/10 bg-obsidian/70 p-5">
                <span className="mb-8 block h-px w-10 bg-champagne" />
                <p className="text-lg text-white">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="luxury-shell py-20 md:py-28">
        <div className="grid gap-8 md:grid-cols-[1fr_1.15fr] md:items-stretch">
          <div>
            <p className="text-xs uppercase tracking-[0.34em] text-champagne">Location</p>
            <h2 className="mt-5 font-serif text-5xl leading-[0.98] text-white md:text-7xl">{property.mapLabel}</h2>
            <p className="mt-7 max-w-lg text-base leading-8 text-white/62">
              A considered map placeholder keeps the demo lightweight while showing where a production integration would place neighborhood intelligence, school catchments, and travel times.
            </p>
          </div>
          <div className="relative min-h-[360px] overflow-hidden border border-white/10 bg-[#121212]">
            <div className="absolute inset-0 opacity-35 [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:42px_42px]" />
            <div className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-champagne/60 bg-champagne/12 text-champagne shadow-gold">
              <span className="h-3 w-3 rounded-full bg-champagne" />
            </div>
            <div className="absolute bottom-6 left-6 right-6 border border-white/10 bg-obsidian/78 p-4 backdrop-blur-xl">
              <p className="text-xs uppercase tracking-[0.26em] text-champagne">Map preview</p>
              <p className="mt-2 text-sm text-white/62">{property.mapLabel}</p>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </main>
  );
}
