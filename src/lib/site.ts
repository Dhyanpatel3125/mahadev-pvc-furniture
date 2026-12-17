export const BRAND_NAME = "MAHADEV P.V.C. FURNITURE";
export const BRAND_LOGO = "/images/mahadev_pvc_furniture_logo_4k.png";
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
    img: "/images/service-pvc-furniture.png",
    iconKey: "pvc",
  },
  {
    name: "PVC Modular Kitchen",
    desc: "Hygienic, moisture-resistant modular PVC kitchens designed for smooth daily cooking and smart storage.",
    img: "/images/col-kitchen.jpg",
    iconKey: "kitchen",
  },
  {
    name: "Aluminium Furniture",
    desc: "Sleek, rust-free aluminium cabinets, wardrobes, and partitions built for modern residential and commercial spaces.",
    img: "/images/col-wardrobe-sliding.jpg",
    iconKey: "aluminium-furniture",
  },
  {
    name: "Aluminium Doors and Windows",
    desc: "Precision-fitted aluminium sliding windows and glass doors offering clean lines and weather-resistant performance.",
    img: "/images/service-aluminium-door.png",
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
    img: "/images/service-cnc-partition.png",
    iconKey: "cnc",
  },
  {
    name: "PVC and Flush Doors",
    desc: "Durable waterproof PVC doors and laminated flush doors ideal for bathrooms, rooms, and main entrances.",
    img: "/images/service-wooden-door.png",
    iconKey: "doors",
  },
  {
    name: "Home Interior Furniture",
    desc: "Coordinated living, kitchen, wardrobe, and dining furniture tailored to match your home's layout and finishes.",
    img: "/images/col-wardrobe-dressing.jpg",
    iconKey: "interior",
  },
  {
    name: "All Fabrication Works",
    desc: "Sturdy stainless steel balcony and staircase railings, gates, and custom structural fabrication works.",
    img: "/images/col-interior-foyer.jpg",
    iconKey: "steel",
  },
  {
    name: "Custom Furniture Solutions",
    desc: "Made-to-measure dimensions, finishes, and turnkey fabrication solutions for homes, offices, and shops.",
    img: "/images/service-wooden-kitchen.png",
    iconKey: "custom",
  },
] as const;

export function whatsappLink(product?: string): string {
  const text = product
    ? `Hello ${BRAND_NAME}, I'm interested in your ${product}. Could you please share more details?`
    : `Hello ${BRAND_NAME}, I'd like to know more about your furniture and fabrication services.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
