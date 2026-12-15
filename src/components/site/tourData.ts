export interface HotspotData {
  id: string;
  title: string;
  description: string;
  category: string;
  categorySlug:
    | "chairs"
    | "tables"
    | "kitchen-furniture"
    | "office-furniture"
    | "beds"
    | "home-interiors";
  material: string;
  productSlug: string;
  img: string;
}

export interface TourSceneMeta {
  id: string;
  num: string;
  label: string;
  progress: number;
}

export const TOUR_SCENES: readonly TourSceneMeta[] = [
  { id: "road-house", num: "01", label: "Main Road & House", progress: 0 },
  { id: "approach-door", num: "02", label: "Approach Entrance", progress: 0.14 },
  { id: "open-door", num: "03", label: "Open Main Door", progress: 0.22 },
  { id: "living-room", num: "04", label: "Living Room", progress: 0.34 },
  { id: "kitchen", num: "05", label: "Modular Kitchen", progress: 0.48 },
  { id: "return-living", num: "06", label: "Return to Living Room", progress: 0.57 },
  { id: "staircase", num: "07", label: "Oak Staircase", progress: 0.67 },
  { id: "bedroom-door", num: "08", label: "Bedroom Door", progress: 0.77 },
  { id: "master-bedroom", num: "09", label: "Master Bedroom", progress: 0.87 },
  { id: "final-experience", num: "10", label: "Final Experience", progress: 0.99 },
] as const;

export const HERO_HOTSPOTS: Record<string, HotspotData> = {
  "cream-sofa": {
    id: "cream-sofa",
    title: "Premium Cream-Colored Sofa",
    description:
      "Plush cream bouclé seating crafted on a solid seasoned walnut base, tailored for sun-filled luxury living halls.",
    category: "Living Hall Spotlight",
    categorySlug: "home-interiors",
    material: "Warm cream woven upholstery & solid walnut plinth",
    productSlug: "fluted-walnut-tv-unit",
    img: "/images/col-sofa-minimalist.jpg",
  },
  "designer-chair": {
    id: "designer-chair",
    title: "Curved Modern Designer Chairs",
    description:
      "Ergonomic lounge chairs pairing sculptural curved timber shells with breathable cream and olive-sage upholstery.",
    category: "Chair Collection",
    categorySlug: "chairs",
    material: "Carved walnut timber & cream woven linen",
    productSlug: "curved-designer-chair",
    img: "/images/tour-living.webp",
  },
  "marble-table": {
    id: "marble-table",
    title: "Carrara Marble Coffee Table",
    description:
      "Honed round marble coffee table with natural stone veining resting on an architectural brushed bronze base.",
    category: "Table Collection",
    categorySlug: "tables",
    material: "Honed Carrara marble & warm brushed bronze",
    productSlug: "turned-walnut-side-table",
    img: "/images/col-travertine-table.jpg",
  },
  "tv-unit": {
    id: "tv-unit",
    title: "Fluted Walnut Luxury TV Unit",
    description:
      "Full-width fluted walnut wall paneling paired with concealed media cabinetry and warm recessed lighting.",
    category: "Home Interiors",
    categorySlug: "home-interiors",
    material: "Seasoned walnut veneer & brushed champagne accents",
    productSlug: "fluted-walnut-tv-unit",
    img: "/images/col-decor-accent.jpg",
  },
  "kitchen-island": {
    id: "kitchen-island",
    title: "Beige & Walnut Modular Kitchen Island",
    description:
      "Waterfall honed marble island paired with fluted walnut cabinetry, built-in cooktop, and wooden bar stools.",
    category: "Kitchen Furniture",
    categorySlug: "kitchen-furniture",
    material: "Fluted walnut cabinetry, beige lacquer & marble",
    productSlug: "modular-fluted-kitchen-units",
    img: "/images/col-kitchen.jpg",
  },
  "king-bed": {
    id: "king-bed",
    title: "King-Size Upholstered Sanctuary Bed",
    description:
      "Solid walnut platform frame with vertical-channeled cream headboard and breathable layered beige linen bedding.",
    category: "Bed Collection",
    categorySlug: "beds",
    material: "Cream upholstered headboard, walnut rails & woven linen",
    productSlug: "king-size-sanctuary-bed",
    img: "/images/luxury-bedroom.webp",
  },
  "bedroom-vanity": {
    id: "bedroom-vanity",
    title: "Walnut Dressing Console & Wardrobes",
    description:
      "Carved walnut vanity table paired with champagne gold mirror, cream ottoman, and full-height bedroom storage.",
    category: "Home Interiors",
    categorySlug: "home-interiors",
    material: "Solid walnut, champagne gold frame & cream linen",
    productSlug: "fluted-walnut-wardrobes-and-vanity",
    img: "/images/col-wardrobe-dressing.jpg",
  },
};
