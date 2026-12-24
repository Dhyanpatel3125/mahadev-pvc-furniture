export interface EditorialServiceItem {
  number: string;
  id: string;
  name: string;
  tagline: string;
  description: string;
  img: string;
  alt: string;
  gridClass: string;
  aspectClass: string;
}

/**
 * Page-specific editorial data for the 9 client services on /collections.
 * All imagery is curated to avoid sofas and beds completely.
 */
export const EDITORIAL_SERVICES: readonly EditorialServiceItem[] = [
  {
    number: "01",
    id: "pvc-furniture",
    name: "PVC Furniture",
    tagline: "KAKA PVC Profile • Waterproof Joinery",
    description:
      "Waterproof, termite-proof modular TV consoles, crockery units, and tall storage walls engineered with KAKA PVC Profile.",
    img: "/images/service-editorial-pvc.webp",
    alt: "Matte cream and fluted walnut modular PVC TV console and wall cabinetry",
    gridClass: "md:col-span-1 lg:col-span-7",
    aspectClass: "aspect-[16/10]",
  },
  {
    number: "02",
    id: "pvc-modular-kitchen",
    name: "PVC Modular Kitchen",
    tagline: "Kitchen Point • Moisture-Proof Units",
    description:
      "Hygienic, heat- and moisture-resistant modular PVC kitchens crafted for effortless workflow and warm minimalist elegance.",
    img: "/images/col-kitchen.webp",
    alt: "Warm walnut and travertine PVC modular kitchen island with timber stools",
    gridClass: "md:col-span-1 lg:col-span-5",
    aspectClass: "aspect-[4/3] lg:aspect-[5/6]",
  },
  {
    number: "03",
    id: "aluminium-furniture",
    name: "Aluminium Furniture",
    tagline: "Champagne Profiles • Fluted Glass",
    description:
      "Slim anodized aluminium-frame wardrobes and display cabinetry blending architectural precision with lasting corrosion resistance.",
    img: "/images/service-editorial-aluminium-furniture.webp",
    alt: "Matte champagne-bronze aluminium wardrobe with fluted glass doors and warm lighting",
    gridClass: "md:col-span-1 lg:col-span-5",
    aspectClass: "aspect-[4/3] lg:aspect-[4/5]",
  },
  {
    number: "04",
    id: "aluminium-doors-windows",
    name: "Aluminium Doors & Windows",
    tagline: "Acoustic Seal • Slim Sliding Systems",
    description:
      "Precision-engineered powder-coated aluminium sliding doors and architectural casement windows framing serene natural light.",
    img: "/images/service-editorial-aluminium-door.webp",
    alt: "Slim dark-bronze aluminium sliding glass partition doors opening to a sunlit courtyard",
    gridClass: "md:col-span-1 lg:col-span-7 lg:mt-10",
    aspectClass: "aspect-[16/10]",
  },
  {
    number: "05",
    id: "wooden-furniture",
    name: "Wooden Furniture",
    tagline: "Seasoned Timber • Hand-Rubbed Polish",
    description:
      "Sculpted solid-wood dining tables, study desks, chairs, and architectural joinery finished in matte natural walnut.",
    img: "/images/diningtable.webp",
    alt: "Sculpted round oak and walnut wooden dining table with woven dining chairs",
    gridClass: "md:col-span-2 lg:col-span-8",
    aspectClass: "aspect-[16/10]",
  },
  {
    number: "06",
    id: "cnc-partitions",
    name: "CNC Partitions",
    tagline: "Laser-Carved Jaali • Feature Screens",
    description:
      "Bespoke geometric and botanical CNC-cut room dividers softly backlit to define living, foyer, and pooja thresholds.",
    img: "/images/service-editorial-cnc.webp",
    alt: "Warm walnut full-height CNC laser-cut jali room divider partition in sunlit plaster hall",
    gridClass: "md:col-span-1 lg:col-span-4",
    aspectClass: "aspect-[4/5] lg:aspect-[3/4]",
  },
  {
    number: "07",
    id: "pvc-flush-doors",
    name: "PVC & Flush Doors",
    tagline: "Veneer Inlay • Waterproof Frames",
    description:
      "Architectural flush entrance doors with satin-brass inlay alongside heavy-duty waterproof PVC doors for wet areas.",
    img: "/images/service-editorial-doors.webp",
    alt: "Tall walnut veneer flush interior door with fine brass inlay grooves in a cream hallway",
    gridClass: "md:col-span-1 lg:col-span-4",
    aspectClass: "aspect-[4/5]",
  },
  {
    number: "08",
    id: "home-interior-furniture",
    name: "Home Interior Furniture",
    tagline: "Turnkey Craft • Custom Built-Ins",
    description:
      "Tailored floor-to-ceiling wardrobes, vanity consoles, study walls, and bespoke interior woodwork built to site dimensions.",
    img: "/images/col-wardrobe-dressing.webp",
    alt: "Floor-to-ceiling fluted walnut wardrobe with arched brass mirror dressing console",
    gridClass: "md:col-span-1 lg:col-span-4 lg:mt-10",
    aspectClass: "aspect-[4/5]",
  },
  {
    number: "09",
    id: "all-fabrication-works",
    name: "All Fabrication Works",
    tagline: "SS Railings • Gates & Structural Metal",
    description:
      "Brushed stainless steel staircase balustrades, glass railings, designer gates, and commercial steel fabrication across Vadodara.",
    img: "/images/service-editorial-fabrication.webp",
    alt: "Modern oak and glass staircase featuring custom brushed stainless steel handrail fabrication",
    gridClass: "md:col-span-1 lg:col-span-4",
    aspectClass: "aspect-[4/5]",
  },
];
