export const BRAND_NAME = "MAHADEV P.V.C. FURNITURE";
export const BRAND_LOGO = "/images/mahadev_pvc_furniture_logo_splash-sm.webp";
export const OWNER_NAME = "Shivlal Gurjar";
export const TAGLINE_PRIMARY = "Kitchen Point & Aluminium Furniture";
export const TAGLINE_SECONDARY = "Wooden Furniture & All Fabrication Works";
export const PROFILE_PARTNER = "KAKA PVC Profile";

export const PHONE = "+91 99987 52458";
export const PHONE_HREF = "tel:+919998752458";
export const WHATSAPP_NUMBER = "919998752458";
export const EMAIL = "info@mahadevpvcfurniture.com";
export const ADDRESS =
  "A-14, Param Park Society, Opposite Shri Hari Party Plot, Manjalpur, Vadodara – 390011, Gujarat, India.";
export const MAPS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent(
    `${BRAND_NAME}, A-14, Param Park Society, Opposite Shri Hari Party Plot, Manjalpur, Vadodara 390011, Gujarat, India`,
  );

export const SERVICES = [
  {
    name: "PVC Furniture",
    desc: "Waterproof, termite-proof modular PVC wardrobes, TV units, and storage crafted with KAKA PVC Profile.",
    img: "/images/service-pvc-furniture.webp",
    iconKey: "pvc",
  },
  {
    name: "PVC Modular Kitchen",
    desc: "Hygienic, moisture-resistant modular PVC kitchens designed for smooth daily cooking and smart storage.",
    img: "/images/col-kitchen.webp",
    iconKey: "kitchen",
  },
  {
    name: "Aluminium Furniture",
    desc: "Sleek, rust-free aluminium cabinets, wardrobes, and partitions built for modern residential and commercial spaces.",
    img: "/images/col-wardrobe-sliding.webp",
    iconKey: "aluminium-furniture",
  },
  {
    name: "Aluminium Doors and Windows",
    desc: "Precision-fitted aluminium sliding windows and glass doors offering clean lines and weather-resistant performance.",
    img: "/images/service-aluminium-door.webp",
    iconKey: "aluminium-door",
  },
  {
    name: "Wooden Furniture",
    desc: "Crafted solid and engineered wooden tables, chairs, wardrobes, and interior pieces finished in warm walnut tones.",
    img: "/images/craft.webp",
    iconKey: "wooden-furniture",
  },
  {
    name: "CNC Partitions",
    desc: "Decorative precision-carved CNC jali room dividers and backlit wall panels tailored to your interiors.",
    img: "/images/service-cnc-partition.webp",
    iconKey: "cnc",
  },
  {
    name: "PVC and Flush Doors",
    desc: "Durable waterproof PVC doors and laminated flush doors ideal for bathrooms, rooms, and main entrances.",
    img: "/images/service-wooden-door.webp",
    iconKey: "doors",
  },
  {
    name: "Home Interior Furniture",
    desc: "Coordinated living, kitchen, wardrobe, and dining furniture tailored to match your home's layout and finishes.",
    img: "/images/col-wardrobe-dressing.webp",
    iconKey: "interior",
  },
  {
    name: "All Fabrication Works",
    desc: "Sturdy stainless steel balcony and staircase railings, gates, and custom structural fabrication works.",
    img: "/images/col-interior-foyer.webp",
    iconKey: "steel",
  },
  {
    name: "Custom Furniture Solutions",
    desc: "Made-to-measure dimensions, finishes, and turnkey fabrication solutions for homes, offices, and shops.",
    img: "/images/service-wooden-kitchen-premium.webp",
    iconKey: "custom",
  },
] as const;

export interface ShowroomServiceItem {
  id: string;
  number: string;
  name: string;
  tagline: string;
  desc: string;
  img: string;
  alt: string;
  targetTo: "/collections";
  targetHash: string;
}

export const SHOWROOM_SERVICES: readonly ShowroomServiceItem[] = [
  {
    id: "cnc-partition",
    number: "01",
    name: "CNC Partition",
    tagline: "Custom Jaali & Screens",
    desc: "Precision-carved CNC lattice dividers and softly backlit panels designed to define living halls, foyers, and dining thresholds.",
    img: "/images/service-editorial-cnc.webp",
    alt: "Warm walnut full-height CNC laser-cut jali room divider partition",
    targetTo: "/collections",
    targetHash: "cnc-partitions",
  },
  {
    id: "pvc-furniture-kitchen",
    number: "02",
    name: "PVC Furniture Kitchen",
    tagline: "Waterproof KAKA PVC Profile",
    desc: "Hygienic, termite-proof modular PVC kitchens and matte cream cabinetry crafted for lasting moisture resistance and clean lines.",
    img: "/images/service-pvc-kitchen-editorial.webp",
    alt: "Waterproof cream and beige modular PVC kitchen with LED lighting",
    targetTo: "/collections",
    targetHash: "pvc-modular-kitchen",
  },
  {
    id: "aluminium-door",
    number: "03",
    name: "Aluminium Door",
    tagline: "Slim Glazed Profiles",
    desc: "Architectural anodized and powder-coated aluminium doors offering crisp sightlines, smooth gliding hardware, and lasting durability.",
    img: "/images/service-editorial-aluminium-door.webp",
    alt: "Slim dark-bronze aluminium sliding glass door opening to courtyard",
    targetTo: "/collections",
    targetHash: "aluminium-doors-windows",
  },
  {
    id: "wooden-door",
    number: "04",
    name: "Wooden Door",
    tagline: "Flush & Brass-Inlaid Entryways",
    desc: "Bespoke laminated and solid timber doors featuring fine metallic inlay channels, solid frames, and smooth architectural finishes.",
    img: "/images/service-editorial-doors.webp",
    alt: "Tall walnut laminated flush interior door with brass inlay details",
    targetTo: "/collections",
    targetHash: "pvc-flush-doors",
  },
  {
    id: "wooden-kitchen-modern",
    number: "05",
    name: "Wooden Kitchen – Modern Design",
    tagline: "Streamlined Fluted Cabinetry",
    desc: "Contemporary wooden modular kitchens combining clean handleless walnut cabinetry, concealed storage, and warm stone counters.",
    img: "/images/col-kitchen.webp",
    alt: "Modern fluted walnut wooden modular kitchen island with warm lighting",
    targetTo: "/collections",
    targetHash: "pvc-modular-kitchen",
  },
  {
    id: "wooden-kitchen-premium",
    number: "06",
    name: "Wooden Kitchen – Premium Design",
    tagline: "Flagship Villa Architecture",
    desc: "Signature bespoke wooden kitchens featuring rich seasoned walnut veneer, brass channels, veined marble islands, and ambient lighting.",
    img: "/images/service-wooden-kitchen-premium.webp",
    alt: "Luxury bespoke walnut wooden kitchen with marble waterfall island",
    targetTo: "/collections",
    targetHash: "kitchen-furniture",
  },
] as const;

export function whatsappLink(product?: string): string {
  const text = product
    ? `Hello ${BRAND_NAME}, I'm interested in your ${product}. Could you please share more details?`
    : `Hello ${BRAND_NAME}, I'd like to know more about your furniture and fabrication services.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
