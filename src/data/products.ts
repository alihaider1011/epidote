export type Category = "bridal" | "fancy" | "formal";

export interface Product {
  id: string;
  name: string;
  category: Category;
  priceRange: string;
  tagline: string;
  description: string;
  details: string[];
  gradientFrom: string;
  gradientTo: string;
  featured: boolean;
  badge?: string;
}

export const products: Product[] = [
  {
    id: "ivory-dream-lehenga",
    name: "Ivory Dream Lehenga",
    category: "bridal",
    priceRange: "PKR 85,000 onwards",
    tagline: "Timeless elegance for your most cherished day",
    description:
      "A stunning ivory bridal lehenga adorned with intricate gold zardozi embroidery and delicate mirror work. Crafted from the finest silk, this ensemble radiates grace and grandeur. Fully customizable in fabric, color, and embellishment to perfectly match your vision.",
    details: [
      "100% pure silk fabric",
      "Hand-done zardozi & mirror embroidery",
      "Includes lehenga, blouse & dupatta",
      "Fully customizable color, size & embellishments",
      "4–6 week delivery for custom orders",
      "Dry clean only",
    ],
    gradientFrom: "#F5F0E8",
    gradientTo: "#DCC99A",
    featured: true,
    badge: "Bestseller",
  },
  {
    id: "crimson-royale",
    name: "Crimson Royale Bridal Set",
    category: "bridal",
    priceRange: "PKR 95,000 onwards",
    tagline: "Bold, passionate, unforgettable",
    description:
      "A regal deep crimson bridal ensemble featuring an elaborately embroidered lehenga with hand-sewn dabka and sequin work. The rich red hue symbolizes love and new beginnings, perfect for nikah or barat.",
    details: [
      "Pure raw silk with velvet accents",
      "Hand-done dabka, tilla & sequin embroidery",
      "3-piece set: lehenga, blouse & dupatta",
      "Custom sizing available",
      "4–6 week turnaround",
    ],
    gradientFrom: "#6B0F0F",
    gradientTo: "#C53030",
    featured: true,
    badge: "New",
  },
  {
    id: "champagne-whisper",
    name: "Champagne Whisper Gharara",
    category: "bridal",
    priceRange: "PKR 70,000 onwards",
    tagline: "Subtle luxury, head to toe",
    description:
      "A breathtaking champagne gharara set featuring delicate thread embroidery with pearl accents. Perfect for valima or mehndi ceremonies, offering a refined and contemporary take on traditional Pakistani bridal wear.",
    details: [
      "Georgette & organza fabric blend",
      "Pearl & thread embroidery",
      "3-piece: gharara pants, kameez & dupatta",
      "Available in custom colors",
      "3–4 week delivery",
    ],
    gradientFrom: "#F5E6C8",
    gradientTo: "#E0C890",
    featured: false,
  },
  {
    id: "midnight-shararah",
    name: "Midnight Blue Shararah",
    category: "bridal",
    priceRange: "PKR 75,000 onwards",
    tagline: "Where tradition meets the night sky",
    description:
      "An enchanting midnight blue shararah set embellished with silver gota patti and resham embroidery. Merges traditional Pakistani craftsmanship with a contemporary aesthetic — for the bride who dares to be different.",
    details: [
      "Heavy chiffon fabric",
      "Silver gota patti & resham embroidery",
      "Full shararah set with matching dupatta",
      "Customizable in size & embellishment intensity",
      "4–5 week delivery",
    ],
    gradientFrom: "#0D1B6E",
    gradientTo: "#3949AB",
    featured: false,
  },
  {
    id: "jade-garden-sharara",
    name: "Jade Garden Sharara",
    category: "fancy",
    priceRange: "PKR 35,000 onwards",
    tagline: "Blooming elegance for every celebration",
    description:
      "A vibrant jade green sharara set adorned with floral embroidery and sequin accents. Perfect for mehndi, dholki, or any festive occasion. The rich emerald tones and delicate craftsmanship make this a showstopper.",
    details: [
      "Pure chiffon with silk lining",
      "Floral thread & sequin embroidery",
      "3-piece set with dupatta",
      "Available in sizes XS–3XL",
      "2–3 week delivery",
    ],
    gradientFrom: "#1B5E20",
    gradientTo: "#43A047",
    featured: true,
    badge: "Popular",
  },
  {
    id: "dusty-rose-gown",
    name: "Dusty Rose Evening Gown",
    category: "fancy",
    priceRange: "PKR 40,000 onwards",
    tagline: "An evening to remember",
    description:
      "A floor-length dusty rose evening gown with subtle shimmer and an elegant draped silhouette. Designed for formal dinners, engagement parties, and special events. The timeless rose tone flatters all skin tones beautifully.",
    details: [
      "Satin-back crepe with shimmer overlay",
      "Subtle bead & sequin accents",
      "Floor-length with optional train",
      "Custom sizing & length",
      "2–3 week delivery",
    ],
    gradientFrom: "#B5545C",
    gradientTo: "#EBA8AD",
    featured: true,
    badge: "Trending",
  },
  {
    id: "royal-plum-kaftan",
    name: "Royal Plum Kaftan",
    category: "fancy",
    priceRange: "PKR 28,000 onwards",
    tagline: "Effortless glamour, every occasion",
    description:
      "A luxurious deep plum kaftan with intricate gold embroidery at the neckline and cuffs. Flowing, comfortable, and breathtakingly elegant — ideal for family gatherings, Eid, and formal dinners.",
    details: [
      "Premium chiffon fabric",
      "Gold zari embroidery",
      "One-size-fits-most with custom sizing available",
      "Fully lined",
      "2–3 week delivery",
    ],
    gradientFrom: "#4A148C",
    gradientTo: "#7B1FA2",
    featured: false,
  },
  {
    id: "emerald-anarkali",
    name: "Emerald Festive Anarkali",
    category: "fancy",
    priceRange: "PKR 32,000 onwards",
    tagline: "Festive magic in every thread",
    description:
      "A dramatic floor-length emerald anarkali with silver embroidery and a flowing silhouette. Perfect for weddings, festivals, and any celebration where you want to make a lasting impression.",
    details: [
      "Heavy georgette fabric",
      "Silver resham & dabka embroidery",
      "Includes churidar pajama & dupatta",
      "Available in custom colors",
      "3–4 week delivery",
    ],
    gradientFrom: "#1B4D3E",
    gradientTo: "#2E8B6A",
    featured: false,
  },
  {
    id: "pearl-white-suit",
    name: "Pearl White Formal Suit",
    category: "formal",
    priceRange: "PKR 22,000 onwards",
    tagline: "Polished refinement for every occasion",
    description:
      "A crisp pearl white 3-piece formal suit with subtle embroidery at the neckline. Clean, elegant, and timeless — perfect for office events, formal meetings, and sophisticated gatherings.",
    details: [
      "Lawn & cotton blend",
      "Minimal thread embroidery",
      "3-piece: kameez, trouser & dupatta",
      "Machine washable",
      "1–2 week delivery",
    ],
    gradientFrom: "#E8E0D5",
    gradientTo: "#D0C8BC",
    featured: false,
  },
  {
    id: "saffron-silk-kurta",
    name: "Saffron Silk Kurta Set",
    category: "formal",
    priceRange: "PKR 18,000 onwards",
    tagline: "Warmth and grace in every stitch",
    description:
      "A vibrant saffron silk kurta paired with ivory straight trousers and a matching dupatta. The warm golden tone is perfect for autumn celebrations, formal dinners, and Eid gatherings.",
    details: [
      "Pure silk kurta, cotton trouser",
      "Minimal gota embellishments",
      "3-piece set",
      "Custom sizing available",
      "1–2 week delivery",
    ],
    gradientFrom: "#BF360C",
    gradientTo: "#FF8F00",
    featured: false,
  },
  {
    id: "sage-coord-set",
    name: "Sage Linen Co-ord Set",
    category: "formal",
    priceRange: "PKR 15,000 onwards",
    tagline: "Modern minimalism meets Pakistani heritage",
    description:
      "A contemporary sage green linen co-ordinate set combining a tailored shirt with wide-leg trousers. Minimal in design but rich in quality, versatile from daytime meetings to evening socials.",
    details: [
      "Premium linen fabric",
      "Minimal embroidery detail",
      "Coordinated 2-piece set",
      "Breathable & comfortable",
      "1 week delivery",
    ],
    gradientFrom: "#4E7C59",
    gradientTo: "#8DB87A",
    featured: false,
  },
];

export const categories: Record<
  Category,
  { name: string; description: string; gradient: { from: string; to: string } }
> = {
  bridal: {
    name: "Bridal Collection",
    description: "Exquisitely handcrafted bridal ensembles for your most cherished moments",
    gradient: { from: "#6B0F0F", to: "#B71C1C" },
  },
  fancy: {
    name: "Fancy Wear",
    description: "Glamorous pieces for every celebration, party, and special occasion",
    gradient: { from: "#1B4D3E", to: "#2E8B6A" },
  },
  formal: {
    name: "Formal Collection",
    description: "Refined and elegant formal wear for the sophisticated woman",
    gradient: { from: "#1A237E", to: "#283593" },
  },
};

export function getProductsByCategory(category: Category): Product[] {
  return products.filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
