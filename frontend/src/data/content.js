// Curated luxury stock imagery (Unsplash — verified IDs)
export const HERO_VIDEO_POSTER = "https://images.unsplash.com/photo-1604147495798-57beb5d6af73?w=1920&q=80";

export const CATEGORIES = [
  {
    key: "granite",
    title: "Granite",
    subtitle: "Igneous Strength",
    description: "Quarried block-by-block from premier reserves — engineered by nature, perfected by craft.",
    image: "https://images.unsplash.com/photo-1615529182904-14819c35db37?w=1400&q=80",
    accent: "#D4AF37",
  },
  {
    key: "marble",
    title: "Marble & Onyx",
    subtitle: "Sculpted Light",
    description: "Translucent veins, mirror-finish slabs, and rare onyx — the language of palatial interiors.",
    image: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=1400&q=80",
    accent: "#F5E7A3",
  },
  {
    key: "tiles",
    title: "Tiles",
    subtitle: "Precision Surfaces",
    description: "Architectural grade porcelain and natural-stone tiles for floor, façade and feature walls.",
    image: "https://images.unsplash.com/photo-1615873968403-89e068629265?w=1400&q=80",
    accent: "#B8860B",
  },
  {
    key: "sanitary",
    title: "Sanitary",
    subtitle: "Crafted Bath Ware",
    description: "Designer faucets, ceramicware and accessories sourced from Europe's finest ateliers.",
    image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=1400&q=80",
    accent: "#D4AF37",
  },
];

export const WHY = [
  { title: "Premium Quality", body: "Hand-selected slabs graded against international AAA quarry standards.", size: "lg" },
  { title: "Global Sourcing", body: "Italy · Brazil · Norway · India — direct relationships with the world's finest quarries.", size: "md" },
  { title: "Massive Inventory", body: "10,000+ slabs ready in our climate-controlled warehouse." },
  { title: "Fast Delivery", body: "Pan-India white-glove logistics — site delivery in 7-15 days." },
  { title: "Expert Support", body: "Dedicated stone consultants for architects & interior studios." },
  { title: "Trusted Partnerships", body: "Featured in 500+ luxury residences and hospitality projects." },
];

const M1 = "https://images.unsplash.com/photo-1604147495798-57beb5d6af73?w=900&q=80";
const M2 = "https://images.unsplash.com/photo-1615873968403-89e068629265?w=900&q=80";
const M3 = "https://images.unsplash.com/photo-1618220179428-22790b461013?w=900&q=80";
const M4 = "https://images.unsplash.com/photo-1604147706283-d7119b5b822c?w=900&q=80";
const M5 = "https://images.unsplash.com/photo-1615529182904-14819c35db37?w=900&q=80";
const M6 = "https://images.unsplash.com/photo-1604147706283-d7119b5b822c?w=900&q=80&sat=-40&blur=0";
const M7 = "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=900&q=80";

export const GALLERY = [
  { id: 1, cat: "granite", src: M5, h: 480, name: "Galaxy Gold" },
  { id: 2, cat: "marble", src: M3, h: 620, name: "Calacatta Gold" },
  { id: 3, cat: "tiles", src: M2, h: 420, name: "Architectural White" },
  { id: 4, cat: "granite", src: M4, h: 540, name: "Imperial Black" },
  { id: 5, cat: "marble", src: M2, h: 360, name: "Statuario Veneto" },
  { id: 6, cat: "sanitary", src: M7, h: 500, name: "Atelier Brushed Brass" },
  { id: 7, cat: "granite", src: M6, h: 480, name: "Steel Grey" },
  { id: 8, cat: "marble", src: M1, h: 600, name: "Onyx Aurora" },
  { id: 9, cat: "tiles", src: M3, h: 380, name: "Luxe Porcelain" },
  { id: 10, cat: "granite", src: M5, h: 520, name: "Stellar Quartz" },
  { id: 11, cat: "marble", src: M1, h: 460, name: "Onyx Translucent" },
  { id: 12, cat: "tiles", src: M2, h: 420, name: "Vein Cut Travertine" },
];

export const VISUALIZER_PAIRS = [
  { id: "v1", left: { name: "Statuario Veneto", img: M2 }, right: { name: "Calacatta Gold", img: M3 } },
  { id: "v2", left: { name: "Imperial Black", img: M4 }, right: { name: "Steel Grey", img: M6 } },
  { id: "v3", left: { name: "Onyx Aurora", img: M1 }, right: { name: "Galaxy Gold", img: M5 } },
];

export const STATS = [
  { value: 1200, suffix: "+", label: "Projects Delivered" },
  { value: 850, suffix: "+", label: "Product Variations" },
  { value: 65, suffix: "+", label: "Cities Served" },
  { value: 5000, suffix: "+", label: "Happy Clients" },
];

export const TESTIMONIALS = [
  { name: "Aanya Kapoor", role: "Principal Architect, Studio Aarambh", quote: "Manibhadra delivered the rarest onyx slabs we'd seen — flawless veining and white-glove on-site service." },
  { name: "Ravi Mehta", role: "Founder, Mehta Luxury Homes", quote: "Their inventory is unmatched in India. We've sourced 14 villas worth of stone from them — never a delay." },
  { name: "Sara D'Souza", role: "Interior Designer", quote: "The visualizer experience and slab matching process is world-class. They are our default stone partner." },
  { name: "Karan Shah", role: "Hospitality Group Director", quote: "Marble for two five-star hotels, all sourced and delivered in eight weeks. Operationally, they are exceptional." },
  { name: "Priya Nair", role: "Architect, Nair & Associates", quote: "Manibhadra's gold-veined Calacatta turned our master bath into the centerpiece of the home." },
];

export const TIMELINE = [
  { year: "2008", title: "Founded", body: "Started as a single-yard granite exporter in Western India." },
  { year: "2014", title: "Global Sourcing", body: "Direct partnerships established with quarries in Italy, Brazil and Norway." },
  { year: "2019", title: "Luxury Studio", body: "Launched flagship climate-controlled showroom for marble & onyx." },
  { year: "2024", title: "Pan-India", body: "Serving 65+ cities with white-glove site delivery and design consultation." },
];
