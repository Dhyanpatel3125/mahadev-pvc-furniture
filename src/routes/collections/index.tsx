import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useRef } from "react";
import { CategoryRail } from "@/components/collections/CategoryRail";
import { CollectionSections } from "@/components/collections/CollectionSections";
import { CollectionsHero } from "@/components/collections/CollectionsHero";
import { ServicesShowcase } from "@/components/collections/ServicesShowcase";
import { useCollectionsMotion } from "@/components/collections/useCollectionsMotion";
import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";

export const Route = createFileRoute("/collections/")({
  head: () => ({
    meta: [
      { title: "Services & Collections — MAHADEV P.V.C. FURNITURE, Vadodara" },
      {
        name: "description",
        content:
          "Explore PVC Furniture, PVC Modular Kitchen, Aluminium Doors & Windows, Wooden Furniture, CNC Partitions, Flush Doors, and Fabrication Works by MAHADEV P.V.C. FURNITURE in Manjalpur, Vadodara.",
      },
      {
        property: "og:title",
        content: "Services & Collections — MAHADEV P.V.C. FURNITURE",
      },
      {
        property: "og:description",
        content:
          "Editorial architectural furniture, waterproof PVC interiors, kitchens, doors, and precision fabrication in Vadodara.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "preload",
        as: "image",
        type: "image/webp",
        href: "/images/col-kitchen.webp",
        fetchPriority: "high",
      },
    ],
  }),
  component: CollectionsPage,
});

function CollectionsPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  useCollectionsMotion(rootRef);

  return (
    <div ref={rootRef} className="min-h-screen overflow-x-clip bg-[#F6F3ED] text-[#351B0B]">
      <Navbar />
      <motion.main
        initial={false}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
      >
        <CollectionsHero />
        <CategoryRail />
        <ServicesShowcase />
        <CollectionSections />
      </motion.main>
      <Footer />
    </div>
  );
}
