export type Property = {
  slug: string;
  title: string;
  price: string;
  location: string;
  region: string;
  type: "Penthouse" | "Villa" | "Townhouse" | "Estate";
  budgetBand: "£2M-£5M" | "£5M-£10M" | "£10M+";
  image: string;
  gallery: string[];
  tags: string[];
  summary: string;
  features: string[];
  mapLabel: string;
  advisorNote: string;
};

export const properties: Property[] = [
  {
    slug: "belgravia-private-residence",
    title: "Belgravia Private Residence",
    price: "£18,500,000",
    location: "Belgravia, London",
    region: "London",
    type: "Townhouse",
    budgetBand: "£10M+",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1800&q=85"
    ],
    tags: ["Luxury", "Private Garden", "Concierge"],
    summary: "A discreet five-bedroom townhouse moments from Eaton Square, shaped around privacy, entertaining, and exacting modern craft.",
    features: ["Five principal suites", "Private landscaped garden", "Wine room and cinema", "Passenger lift", "Secure underground parking"],
    mapLabel: "Eaton Square, Belgravia",
    advisorNote: "Experience unmatched elegance in the heart of London, where heritage architecture meets a private-hotel standard of service."
  },
  {
    slug: "mayfair-sky-penthouse",
    title: "Mayfair Sky Penthouse",
    price: "£24,000,000",
    location: "Mayfair, London",
    region: "London",
    type: "Penthouse",
    budgetBand: "£10M+",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=85"
    ],
    tags: ["Skyline", "Terrace", "New Build"],
    summary: "An architectural penthouse with panoramic terraces, gallery-like living spaces, and sunrise-to-sunset views across central London.",
    features: ["Three wraparound terraces", "Private wellness suite", "Chef's kitchen", "Smart home controls", "24-hour porterage"],
    mapLabel: "Mount Street, Mayfair",
    advisorNote: "Experience unmatched elegance in the heart of London from a residence designed for collectors, hosts, and global citizens."
  },
  {
    slug: "chelsea-riverside-villa",
    title: "Chelsea Riverside Villa",
    price: "£9,750,000",
    location: "Chelsea, London",
    region: "London",
    type: "Villa",
    budgetBand: "£5M-£10M",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1800&q=85"
    ],
    tags: ["River View", "Family", "Garden"],
    summary: "A calm riverside villa with broad lateral spaces, layered natural materials, and rare outdoor volume in prime Chelsea.",
    features: ["Four bedroom suites", "River-facing reception", "South-west garden", "Gym and sauna", "Gated mews access"],
    mapLabel: "Chelsea Embankment",
    advisorNote: "Experience unmatched elegance in the heart of London with a home that feels composed, generous, and quietly cinematic."
  },
  {
    slug: "monaco-bay-estate",
    title: "Monaco Bay Estate",
    price: "€31,000,000",
    location: "Larvotto, Monaco",
    region: "Monaco",
    type: "Estate",
    budgetBand: "£10M+",
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?auto=format&fit=crop&w=1800&q=85"
    ],
    tags: ["Sea View", "Pool", "Private Lift"],
    summary: "A sculptural coastal estate with cinematic sea views, resort-grade amenities, and effortless access to Monaco's finest addresses.",
    features: ["Infinity pool", "Six bedroom suites", "Private lift", "Spa and hammam", "Multi-car garage"],
    mapLabel: "Avenue Princesse Grace",
    advisorNote: "Experience unmatched elegance above the Mediterranean, where every room is oriented toward light, privacy, and horizon."
  },
  {
    slug: "cotswolds-modern-manor",
    title: "Cotswolds Modern Manor",
    price: "£6,400,000",
    location: "Chipping Norton, Cotswolds",
    region: "Cotswolds",
    type: "Estate",
    budgetBand: "£5M-£10M",
    image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1800&q=85"
    ],
    tags: ["Country", "Wellness", "Acreage"],
    summary: "A contemporary manor set within rolling private grounds, balancing rural quiet with uncompromising hospitality spaces.",
    features: ["Eleven acres", "Indoor pool", "Guest cottage", "Cinema barn", "Equestrian potential"],
    mapLabel: "West Oxfordshire",
    advisorNote: "Experience unmatched elegance beyond the city, with space for retreat, hosting, and long-weekend rituals."
  },
  {
    slug: "kensington-gallery-house",
    title: "Kensington Gallery House",
    price: "£4,950,000",
    location: "Kensington, London",
    region: "London",
    type: "Townhouse",
    budgetBand: "£2M-£5M",
    image: "https://images.unsplash.com/photo-1600607688960-e095ff83135c?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600607688960-e095ff83135c?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1600607688066-890987f18a86?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1600566753151-384129cf4e3e?auto=format&fit=crop&w=1800&q=85"
    ],
    tags: ["Design-Led", "Garden", "Turnkey"],
    summary: "A design-led Kensington home with tranquil interiors, an artful material palette, and effortless lock-up-and-leave convenience.",
    features: ["Three bedrooms", "Open-plan gallery kitchen", "Courtyard garden", "Principal dressing room", "Integrated lighting scenes"],
    mapLabel: "Kensington Church Street",
    advisorNote: "Experience unmatched elegance in the heart of London through a home that makes everyday living feel curated."
  }
];

export const popularLocations = ["Mayfair", "Belgravia", "Chelsea", "Monaco", "Cotswolds"];

export const budgetBands = ["£2M-£5M", "£5M-£10M", "£10M+"] as const;

export const propertyTypes = ["Penthouse", "Villa", "Townhouse", "Estate"] as const;
