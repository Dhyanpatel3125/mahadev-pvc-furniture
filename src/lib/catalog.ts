export type CategorySlug =
  "chairs" | "tables" | "kitchen-furniture" | "office-furniture" | "beds" | "home-interiors";

export interface ProductItem {
  slug: string;
  name: string;
  categorySlug: CategorySlug;
  categoryName: string;
  tagline: string;
  description: string;
  img: string;
  alt: string;
  gallery: { src: string; alt: string }[];
  materials?: string[];
  customizationNote: string;
}

export interface CategoryCollection {
  slug: CategorySlug;
  number: string;
  name: string;
  navLabel: string;
  headline: string;
  subtitle: string;
  description: string;
  bannerImg: string;
  bannerAlt: string;
  theme: "ivory" | "beige" | "walnut";
  layout: "grid" | "horizontal";
  products: ProductItem[];
}

export const CATEGORIES: CategoryCollection[] = [
  {
    slug: "chairs",
    number: "01",
    name: "Chair Collection",
    navLabel: "Chairs",
    headline: "Designed for Comfort.",
    subtitle: "Wooden, Dining, Accent, Designer & Office Chairs",
    description:
      "Hand-shaped solid timber frames, woven cane, supple leather, and textured upholstery tailored for everyday comfort and timeless poise.",
    bannerImg: "/images/chairs.webp",
    bannerAlt: "Pair of handcrafted wooden and woven cane accent chairs in a sunlit room",
    theme: "ivory",
    layout: "grid",
    products: [
      {
        slug: "wooden-craft-chair",
        name: "Handcrafted Wooden Chairs",
        categorySlug: "chairs",
        categoryName: "Chair Collection",
        tagline: "Wooden Chairs",
        description:
          "Hand-sanded solid timber chairs shaped for natural posture, revealing living wood grain across every joint.",
        img: "/images/craft.webp",
        alt: "Craftsman hand-finishing a curved solid wooden chair frame",
        gallery: [
          { src: "/images/craft.webp", alt: "Handcrafted solid wood chair joinery" },
          { src: "/images/chairs.webp", alt: "Woven cane and solid timber lounge chairs" },
        ],
        materials: ["Solid timber frame", "Hand-rubbed natural polish"],
        customizationNote:
          "Custom wood tones, polish finishes, and seating cushions available on showroom consultation.",
      },
      {
        slug: "sculpted-dining-chair",
        name: "Sculpted Dining Chairs",
        categorySlug: "chairs",
        categoryName: "Chair Collection",
        tagline: "Dining Chairs",
        description:
          "Ergonomically curved solid wood backrests paired with tailored seat pads built for unhurried family meals.",
        img: "/images/col-dining-chair.jpg",
        alt: "Two sculpted walnut dining chairs with oatmeal seats beside a wooden dining table",
        gallery: [
          { src: "/images/col-dining-chair.jpg", alt: "Sculpted Dining Chairs" },
          { src: "/images/craft.webp", alt: "Curved solid timber craftsmanship" },
        ],
        materials: ["Walnut wood frame", "Textured upholstered seat"],
        customizationNote:
          "Available individually or as coordinated dining sets with bespoke upholstery options.",
      },
      {
        slug: "woven-cane-accent-chair",
        name: "Woven Cane Accent Chairs",
        categorySlug: "chairs",
        categoryName: "Chair Collection",
        tagline: "Accent Chairs",
        description:
          "Architectural low-slung accent chairs pairing angled solid wood legs with breathable hand-woven cane backs.",
        img: "/images/chairs.webp",
        alt: "Pair of wooden accent chairs with woven cane backrests and cream cushions",
        gallery: [
          { src: "/images/chairs.webp", alt: "Woven Cane Accent Chairs" },
          { src: "/images/tour-living.webp", alt: "Accent chairs styled in a sunlit hall" },
        ],
        materials: ["Solid timber frame", "Hand-woven natural cane", "Linen cushions"],
        customizationNote:
          "Tailor timber stain and cushion fabric swatches at our Keshod showroom.",
      },
      {
        slug: "curved-designer-chair",
        name: "Curved Modern Designer Chairs",
        categorySlug: "chairs",
        categoryName: "Chair Collection",
        tagline: "Modern Designer Chairs",
        description:
          "Wrap-around sculptural chairs balanced on tapered walnut legs, bringing serene warmth to living halls and studies.",
        img: "/images/tour-living.webp",
        alt: "Two curved bouclé modern designer chairs facing a round wooden center table",
        gallery: [
          { src: "/images/tour-living.webp", alt: "Curved Modern Designer Chairs" },
          { src: "/images/chairs.webp", alt: "Woven cane accent chair alternative" },
        ],
        materials: ["Textured bouclé upholstery", "Tapered walnut legs"],
        customizationNote:
          "Ask our team about custom upholstery textures, hues, and wooden base finishes.",
      },
      {
        slug: "executive-office-chair",
        name: "Executive Leather Office Chairs",
        categorySlug: "chairs",
        categoryName: "Chair Collection",
        tagline: "Office Chairs",
        description:
          "Supportive high-back office seating combining cognac upholstery, a curved timber shell, and a balanced swivel base.",
        img: "/images/col-office-chair.jpg",
        alt: "Cognac leather and curved walnut office chair beside a wooden study desk",
        gallery: [
          { src: "/images/col-office-chair.jpg", alt: "Executive Leather Office Chair" },
          { src: "/images/craft.webp", alt: "Timber frame detailing" },
        ],
        materials: ["Curved timber shell", "Cognac upholstery", "Brushed metal swivel base"],
        customizationNote:
          "Available for private studies as well as commercial and bulk office orders.",
      },
    ],
  },
  {
    slug: "tables",
    number: "02",
    name: "Table Collection",
    navLabel: "Tables",
    headline: "Gather Around Craft.",
    subtitle: "Dining, Center, Side, Study & Office Tables",
    description:
      "Enduring solid wood dining tables, sculpted center tables, turned side tables, and clean-lined study desks built to anchor every room.",
    bannerImg: "/images/diningtable.webp",
    bannerAlt: "Round solid wood pedestal dining table surrounded by woven-seat wooden chairs",
    theme: "beige",
    layout: "horizontal",
    products: [
      {
        slug: "pedestal-dining-table",
        name: "Pedestal & Family Dining Tables",
        categorySlug: "tables",
        categoryName: "Table Collection",
        tagline: "Dining Tables",
        description:
          "Round pedestal and rectangular solid timber dining tables crafted at the heart of the home for daily meals and gatherings.",
        img: "/images/diningtable.webp",
        alt: "Round solid oak pedestal dining table in natural light",
        gallery: [
          { src: "/images/diningtable.webp", alt: "Round pedestal dining table" },
          { src: "/images/dining.webp", alt: "Rectangular six-seater dining table" },
        ],
        materials: ["Solid timber top & pedestal", "Protective matte wood finish"],
        customizationNote:
          "Available in four, six, and eight-seater proportions with custom polish shades.",
      },
      {
        slug: "sculpted-center-table",
        name: "Sculpted Wooden Center Tables",
        categorySlug: "tables",
        categoryName: "Table Collection",
        tagline: "Center Tables",
        description:
          "Low-profile round walnut center tables with cross-grain bases designed to anchor conversation areas cleanly.",
        img: "/images/dining.webp",
        alt: "Solid wooden dining and gathering table with warm finish",
        gallery: [
          { src: "/images/dining.webp", alt: "Solid timber table craftsmanship" },
          { src: "/images/diningtable.webp", alt: "Round timber table profile" },
        ],
        materials: ["Seasoned solid wood", "Hand-finished matte surface"],
        customizationNote:
          "Custom tabletop diameters, heights, and timber finishes available on consultation.",
      },
      {
        slug: "turned-walnut-side-table",
        name: "Turned Walnut Side Tables",
        categorySlug: "tables",
        categoryName: "Table Collection",
        tagline: "Side Tables",
        description:
          "Compact three-legged turned walnut side tables proportioned for reading chairs, bedside nooks, and quiet living corners.",
        img: "/images/hero-table.webp",
        alt: "Round turned walnut side table topped with a stoneware vase",
        gallery: [
          { src: "/images/hero-table.webp", alt: "Turned Walnut Side Table" },
          { src: "/images/decor.webp", alt: "Console and accent table vignette" },
        ],
        materials: ["Turned solid walnut", "Satin hand-oiled finish"],
        customizationNote: "Order individually or in staggered heights tailored to your seating.",
      },
      {
        slug: "walnut-study-and-office-table",
        name: "Minimalist Study & Office Tables",
        categorySlug: "tables",
        categoryName: "Table Collection",
        tagline: "Study & Office Tables",
        description:
          "Clean-lined walnut writing tables and study desks offering calm work surfaces with concealed drawer storage.",
        img: "/images/decor.webp",
        alt: "Slim walnut table with flush concealed drawers against warm plaster wall",
        gallery: [
          { src: "/images/decor.webp", alt: "Slim walnut console and study table" },
          { src: "/images/hero-table.webp", alt: "Turned walnut side table" },
        ],
        materials: ["Solid walnut construction", "Flush drawer joinery"],
        customizationNote:
          "Customizable widths and depths for home studies, foyers, and workspaces.",
      },
    ],
  },
  {
    slug: "kitchen-furniture",
    number: "03",
    name: "Kitchen Furniture",
    navLabel: "Kitchen Furniture",
    headline: "The Heart of Every Home.",
    subtitle: "Modular Units, Cabinets, Storage & Accessories",
    description:
      "Architectural modular kitchen cabinetry, honed stone islands, smart storage units, and solid wood counter seating crafted for daily flow.",
    bannerImg: "/images/col-kitchen.jpg",
    bannerAlt:
      "Modern luxury modular kitchen with fluted walnut cabinets, stone island, and wooden stools",
    theme: "walnut",
    layout: "grid",
    products: [
      {
        slug: "modular-fluted-kitchen-units",
        name: "Modular Fluted Kitchen Units",
        categorySlug: "kitchen-furniture",
        categoryName: "Kitchen Furniture",
        tagline: "Modular Kitchen Units",
        description:
          "Architectural vertical-fluted timber cabinetry paired with a monolithic stone waterfall island for effortless cooking and entertaining.",
        img: "/images/col-kitchen.jpg",
        alt: "Fluted walnut modular kitchen units and monolithic travertine kitchen island",
        gallery: [
          { src: "/images/col-kitchen.jpg", alt: "Modular Fluted Kitchen Units" },
          { src: "/images/dining.webp", alt: "Adjacent kitchen dining furniture" },
        ],
        materials: ["Fluted walnut cabinetry", "Stone counter island", "Solid wood counter stools"],
        customizationNote:
          "Engineered to your kitchen floor plan with tailored cabinetry layouts and finishes.",
      },
      {
        slug: "wooden-kitchen-cabinets-and-storage",
        name: "Kitchen Cabinets & Storage Units",
        categorySlug: "kitchen-furniture",
        categoryName: "Kitchen Furniture",
        tagline: "Kitchen Cabinets & Storage",
        description:
          "Full-height pantry cabinets, under-counter organizers, and warm timber sideboards designed to keep culinary spaces clutter-free.",
        img: "/images/col-wardrobe-sliding.jpg",
        alt: "Flush wooden tall storage cabinetry with warm integrated perimeter lighting",
        gallery: [
          { src: "/images/col-wardrobe-sliding.jpg", alt: "Tall wooden storage cabinetry" },
          { src: "/images/col-kitchen.jpg", alt: "Complete modular kitchen setting" },
        ],
        materials: ["Warm walnut cabinetry", "Recessed hardware & soft-close tracks"],
        customizationNote:
          "Configured to your exact wall dimensions with custom internal organizers and accessories.",
      },
      {
        slug: "kitchen-dining-and-accessories",
        name: "Kitchen Dining & Counter Seating",
        categorySlug: "kitchen-furniture",
        categoryName: "Kitchen Furniture",
        tagline: "Kitchen Accessories & Seating",
        description:
          "Sculpted counter stools, breakfast tables, and warm timber serving accessories harmonizing kitchen islands with dining zones.",
        img: "/images/col-dining-chair.jpg",
        alt: "Solid walnut and upholstered kitchen dining seating",
        gallery: [
          { src: "/images/col-dining-chair.jpg", alt: "Walnut kitchen & dining seating" },
          { src: "/images/col-kitchen.jpg", alt: "Island counter stools in modern kitchen" },
        ],
        materials: ["Solid walnut frames", "Easy-care woven upholstery"],
        customizationNote:
          "Available in counter-height, bar-height, and standard dining proportions.",
      },
    ],
  },
  {
    slug: "office-furniture",
    number: "04",
    name: "Office Furniture",
    navLabel: "Office Furniture",
    headline: "Work in Style.",
    subtitle: "Executive Desks, Chairs, Workstations, Conference & Storage",
    description:
      "Ergonomic office seating, architectural executive desks, multi-seat workstations, boardroom tables, and custom storage built for lasting focus.",
    bannerImg: "/images/office.webp",
    bannerAlt:
      "Executive office featuring a solid walnut desk, tan leather chair, and built-in bookshelves",
    theme: "ivory",
    layout: "horizontal",
    products: [
      {
        slug: "executive-walnut-desk-suite",
        name: "Executive Desks & Office Storage",
        categorySlug: "office-furniture",
        categoryName: "Office Furniture",
        tagline: "Executive Desks & Storage",
        description:
          "Statement walnut executive desks paired with floor-to-ceiling open bookshelves and concealed lower storage cabinets.",
        img: "/images/office.webp",
        alt: "Modern executive office with solid walnut desk and wall-to-wall bookshelves",
        gallery: [
          { src: "/images/office.webp", alt: "Executive Desk & Storage Wall" },
          { src: "/images/col-conference.jpg", alt: "Adjoining conference and workstation space" },
        ],
        materials: ["Walnut veneer & solid wood", "Integrated shelving cabinetry"],
        customizationNote:
          "Custom desk spans, cable management routing, and storage wall configurations.",
      },
      {
        slug: "conference-tables-and-workstations",
        name: "Conference Tables & Workstations",
        categorySlug: "office-furniture",
        categoryName: "Office Furniture",
        tagline: "Conference Tables & Workstations",
        description:
          "Long-span boardroom tables and studio workstations surrounded by tailored armchairs and flush architectural credenzas.",
        img: "/images/col-conference.jpg",
        alt: "Architectural boardroom with solid walnut conference table, armchairs, and workstations",
        gallery: [
          { src: "/images/col-conference.jpg", alt: "Conference Table & Workstations" },
          { src: "/images/office.webp", alt: "Private executive study" },
        ],
        materials: ["Solid walnut table top", "Flush credenza & open shelving"],
        customizationNote:
          "Special pricing and bespoke sizing available for commercial offices and bulk orders.",
      },
      {
        slug: "ergonomic-office-seating",
        name: "Ergonomic Office Chairs",
        categorySlug: "office-furniture",
        categoryName: "Office Furniture",
        tagline: "Office Chairs",
        description:
          "Tailored ergonomic posture support wrapped in warm cognac upholstery and curved walnut backs for long hours of focused work.",
        img: "/images/col-office-chair.jpg",
        alt: "Cognac leather and walnut ergonomic office chair in a sunlit workspace",
        gallery: [
          { src: "/images/col-office-chair.jpg", alt: "Ergonomic Office Chair" },
          { src: "/images/office.webp", alt: "Executive chair at walnut desk" },
        ],
        materials: ["Curved timber shell", "Full-grain style upholstery", "Swivel base"],
        customizationNote:
          "Single-chair studio orders and multi-seat commercial office packages available.",
      },
    ],
  },
  {
    slug: "beds",
    number: "05",
    name: "Bed Collection",
    navLabel: "Beds",
    headline: "Comfort Begins at Home.",
    subtitle: "King, Queen, Wooden, Upholstered & Bedside Tables",
    description:
      "Well-built king-size, queen-size, solid wood, and upholstered beds paired with warm bedside tables for quiet, restorative nights.",
    bannerImg: "/images/luxury-bedroom.webp",
    bannerAlt:
      "Master bedroom suite with king-size upholstered bed, walnut bedside tables, and wardrobe",
    theme: "beige",
    layout: "grid",
    products: [
      {
        slug: "king-size-sanctuary-bed",
        name: "King-Size Sanctuary Beds",
        categorySlug: "beds",
        categoryName: "Bed Collection",
        tagline: "King-Size Beds & Bedside Tables",
        description:
          "Expansive king-size upholstered headboards set on solid timber frames, flanked by warm walnut bedside tables.",
        img: "/images/luxury-bedroom.webp",
        alt: "King-size upholstered bed with walnut platform and matching bedside tables",
        gallery: [
          { src: "/images/luxury-bedroom.webp", alt: "King-Size Sanctuary Bed" },
          { src: "/images/bed.webp", alt: "Channel-tufted upholstered headboard" },
          { src: "/images/bedroom.webp", alt: "Queen-size walnut bed suite" },
        ],
        materials: ["Upholstered headboard", "Solid timber platform frame"],
        customizationNote:
          "Customizable mattress dimensions, optional under-bed storage, and headboard fabrics.",
      },
      {
        slug: "channel-tufted-upholstered-bed",
        name: "Channel-Tufted Upholstered Beds",
        categorySlug: "beds",
        categoryName: "Bed Collection",
        tagline: "Upholstered Beds",
        description:
          "Soft vertical channel-tufted linen headboards and padded frames paired cleanly with wooden bedside tables.",
        img: "/images/bed.webp",
        alt: "Cream channel-tufted upholstered bed with solid timber nightstands",
        gallery: [
          { src: "/images/bed.webp", alt: "Channel-Tufted Upholstered Bed" },
          { src: "/images/luxury-bedroom.webp", alt: "Master bedroom arrangement" },
        ],
        materials: ["Woven linen upholstery", "Kiln-dried inner frame"],
        customizationNote:
          "Available in king, queen, and custom dimensions with stain-resistant fabric choices.",
      },
      {
        slug: "tapered-walnut-queen-bed",
        name: "Wooden Queen-Size Beds",
        categorySlug: "beds",
        categoryName: "Bed Collection",
        tagline: "Queen-Size & Wooden Beds",
        description:
          "Clean-lined solid wood headboards and tapered walnut legs built for enduring strength and calm bedroom warmth.",
        img: "/images/bedroom.webp",
        alt: "Warm walnut wooden queen-size bed with matching bedside tables",
        gallery: [
          { src: "/images/bedroom.webp", alt: "Wooden Queen-Size Bed" },
          { src: "/images/bed.webp", alt: "Upholstered headboard styling" },
        ],
        materials: ["Warm walnut timber finish", "Solid wood frame"],
        customizationNote:
          "Order with matching two-drawer bedside tables and coordinated bedroom wardrobes.",
      },
    ],
  },
  {
    slug: "home-interiors",
    number: "06",
    name: "Home Interiors",
    navLabel: "Home Interiors",
    headline: "Spaces Made Beautiful.",
    subtitle: "Wardrobes, TV Units, Wall Panels, Storage & Custom Interiors",
    description:
      "Bespoke architectural interiors uniting floor-to-ceiling wardrobes, TV console walls, fluted wall panels, storage cabinets, and custom furniture.",
    bannerImg: "/images/col-interior-foyer.jpg",
    bannerAlt:
      "Sunlit double-height residence featuring fluted walnut wall panels and custom seating",
    theme: "walnut",
    layout: "grid",
    products: [
      {
        slug: "fluted-walnut-wardrobes-and-vanity",
        name: "Fluted Wardrobes & Dressing Units",
        categorySlug: "home-interiors",
        categoryName: "Home Interiors",
        tagline: "Wardrobes & Storage Cabinets",
        description:
          "Floor-to-ceiling vertical fluted timber wardrobes with brushed-brass handles paired with integrated dressing consoles.",
        img: "/images/col-wardrobe-dressing.jpg",
        alt: "Fluted walnut wardrobe with brass pulls beside an arched mirror dressing table",
        gallery: [
          { src: "/images/col-wardrobe-dressing.jpg", alt: "Fluted Walnut Wardrobe & Vanity" },
          { src: "/images/col-wardrobe-sliding.jpg", alt: "Sliding alcove wardrobe" },
        ],
        materials: ["Fluted walnut cabinetry", "Brushed brass pulls"],
        customizationNote:
          "Built to ceiling height and exact wall widths with tailored internal organizers.",
      },
      {
        slug: "fluted-wall-panels-and-custom-interiors",
        name: "Wall Panels & Custom Interiors",
        categorySlug: "home-interiors",
        categoryName: "Home Interiors",
        tagline: "Wall Panels & Custom Interior Furniture",
        description:
          "Architectural fluted walnut wall paneling, custom daybeds, and cohesive room joinery tailored to contemporary homes.",
        img: "/images/col-interior-foyer.jpg",
        alt: "Double-height luxury home interior with tall fluted walnut wall paneling",
        gallery: [
          { src: "/images/col-interior-foyer.jpg", alt: "Fluted Wall Panels & Custom Interiors" },
          { src: "/images/hero-bg.webp", alt: "Sunlit plaster hall and oak flooring" },
        ],
        materials: ["Fluted walnut wall paneling", "Oak & stone architectural finishes"],
        customizationNote:
          "Bring your architectural drawings to our Keshod studio for complete turnkey interior joinery.",
      },
      {
        slug: "tv-units-and-decorative-consoles",
        name: "TV Units & Decorative Storage",
        categorySlug: "home-interiors",
        categoryName: "Home Interiors",
        tagline: "TV Units & Storage Cabinets",
        description:
          "Streamlined timber media consoles, entryway benches, and turned accent stools that bring character to every wall.",
        img: "/images/col-decor-accent.jpg",
        alt: "Upholstered bench, turned walnut stools, and brass lamp in an ivory plaster arch",
        gallery: [
          { src: "/images/col-decor-accent.jpg", alt: "Custom entryway bench and accent stools" },
          { src: "/images/decor.webp", alt: "Walnut media and entryway console" },
        ],
        materials: ["Solid walnut joinery", "Ivory bouclé upholstery", "Brushed brass accents"],
        customizationNote:
          "Custom console lengths, concealed wiring compartments, and finish matching on request.",
      },
    ],
  },
];

export const ALL_PRODUCTS: ProductItem[] = CATEGORIES.flatMap((c) => c.products);

export function getCategoryBySlug(slug: string): CategoryCollection | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getProductBySlug(slug: string): ProductItem | undefined {
  return ALL_PRODUCTS.find((p) => p.slug === slug);
}

export const HOMEPAGE_FEATURED_LINKS: Record<string, string> = {
  "Tables & Chairs": "pedestal-dining-table",
  "Bedroom Furniture": "fluted-walnut-wardrobes-and-vanity",
  Beds: "channel-tufted-upholstered-bed",
  "Dining Tables": "sculpted-center-table",
  Chairs: "woven-cane-accent-chair",
  "Center Tables": "turned-walnut-side-table",
};
