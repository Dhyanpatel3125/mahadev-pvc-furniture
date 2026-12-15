export const BRAND_NAME = "MAHADEV P.V.C FURNITURE";
export const BRAND_LOGO = "/images/mahadev_pvc_furniture_logo_4k.png";

export const PHONE = "+91 9408584557";
export const PHONE_HREF = "tel:+919408584557";
export const EMAIL = "info@mahadevpvcfurniture.com";
export const ADDRESS = "Giriraj Udhyog Nagar – 2, Veraval Road, Sondarda, Keshod, Gujarat, India";
export const MAPS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent(`${BRAND_NAME}, Veraval Road, Sondarda, Keshod, Gujarat`);

export const SERVICES = [
  {
    name: "CNC PARTITION",
    desc: "Precision-carved decorative CNC jali partitions and backlit room dividers crafted for modern homes and offices.",
    img: "/images/service-cnc-partition.png",
    iconKey: "cnc",
  },
  {
    name: "PVC FURNITURE",
    desc: "Waterproof, termite-proof modular PVC wardrobes, cabinets, TV units, and custom storage built for lasting durability.",
    img: "/images/service-pvc-furniture.png",
    iconKey: "pvc",
  },
  {
    name: "ALUMINIUM DOOR",
    desc: "Sleek, precision-fitted aluminium and frosted glass doors offering clean architectural lines and smooth operation.",
    img: "/images/service-aluminium-door.png",
    iconKey: "aluminium",
  },
  {
    name: "WOODEN DOOR",
    desc: "Solid crafted main and interior wooden doors featuring warm natural grain finishes and dependable strength.",
    img: "/images/service-wooden-door.png",
    iconKey: "wooden-door",
  },
  {
    name: "WOODEN KITCHEN",
    desc: "Bespoke modular wooden kitchens engineered with smart cabinetry, warm lighting, and practical everyday layouts.",
    img: "/images/service-wooden-kitchen.png",
    iconKey: "kitchen",
  },
] as const;

export function whatsappLink(product?: string): string {
  const text = product
    ? `Hello ${BRAND_NAME}, I'm interested in your ${product}. Could you please share more details?`
    : `Hello ${BRAND_NAME}, I'd like to know more about your furniture and services.`;
  return `https://wa.me/919408584557?text=${encodeURIComponent(text)}`;
}
