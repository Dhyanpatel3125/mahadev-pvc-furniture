import { createFileRoute } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { CategoryRail } from "@/components/collections/CategoryRail";
import { CollectionSections } from "@/components/collections/CollectionSections";
import { CollectionsHero } from "@/components/collections/CollectionsHero";
import { useCollectionsMotion } from "@/components/collections/useCollectionsMotion";
import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";

export const Route = createFileRoute("/collections/")({
  head: () => ({
    meta: [
      { title: "Collections — MAHADEV P.V.C FURNITURE, Keshod" },
      {
        name: "description",
        content:
          "Explore 6 curated furniture collections at MAHADEV P.V.C FURNITURE: Chairs, Tables, Kitchen Furniture, Office Furniture, Beds, and Home Interiors.",
      },
      {
        property: "og:title",
        content: "Explore Our Collections — MAHADEV P.V.C FURNITURE",
      },
      {
        property: "og:description",
        content: "Thoughtfully designed furniture for every corner of your life.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CollectionsPage,
});

function CollectionsPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  useCollectionsMotion(rootRef);

  return (
    <div ref={rootRef} className="min-h-screen overflow-x-clip bg-[#F6F3ED] text-[#25221E]">
      <Navbar overHero />
      <motion.main
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
      >
        <CollectionsHero />
        <CategoryRail />
        <CollectionSections />
      </motion.main>
      <Footer />
    </div>
  );
}
