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
  { id: "suite-door", num: "08", label: "Private Suite Door", progress: 0.77 },
  { id: "custom-interiors", num: "09", label: "Custom Home Interiors", progress: 0.87 },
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
    img: "/images/col-sofa-minimalist.webp",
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
    img: "/images/col-travertine-table.webp",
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
    img: "/images/col-decor-accent.webp",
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
    img: "/images/col-kitchen.webp",
  },
  "fluted-interiors": {
    id: "fluted-interiors",
    title: "Custom Fluted Wall Panels & Lounge",
    description:
      "Full-height fluted walnut wall paneling paired with sculpted lounge chairs and Carrara marble center table.",
    category: "Home Interiors",
    categorySlug: "home-interiors",
    material: "Fluted walnut wall paneling, marble & carved hardwood",
    productSlug: "fluted-wall-panels-and-custom-interiors",
    img: "/images/col-interior-foyer.webp",
  },
  "wardrobe-vanity": {
    id: "wardrobe-vanity",
    title: "Fluted Walnut Wardrobes & Vanity",
    description:
      "Carved walnut dressing console paired with champagne gold mirror, velvet ottoman, and full-height storage wardrobes.",
    category: "Home Interiors",
    categorySlug: "home-interiors",
    material: "Solid walnut, champagne gold frame & PVC/timber joinery",
    productSlug: "fluted-walnut-wardrobes-and-vanity",
    img: "/images/col-wardrobe-dressing.webp",
  },
};
