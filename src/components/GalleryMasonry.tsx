"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

interface GalleryItem {
  id: number;
  title: string;
  category: "thermal" | "electrical" | "moisture" | "industrial" | "property";
  imageUrl: string;
}

const galleryItems: GalleryItem[] = [
  { id: 1, title: "Professional Home & Property Inspections", category: "property", imageUrl: "/images/gallery/gallery-01.jpg" },
  { id: 2, title: "Pre-Move-In Defect Checklist", category: "property", imageUrl: "/images/gallery/gallery-02.jpg" },
  { id: 3, title: "Buying a New House? Thermal Defect Check", category: "thermal", imageUrl: "/images/gallery/gallery-03.jpg" },
  { id: 4, title: "Property Health Checkup Before Investing", category: "property", imageUrl: "/images/gallery/gallery-04.jpg" },
  { id: 5, title: "Quality Construction Audit Report (RERA)", category: "property", imageUrl: "/images/gallery/gallery-05.jpg" },
  { id: 6, title: "Don't Take Home Inspection Lightly", category: "property", imageUrl: "/images/gallery/gallery-06.jpg" },
  { id: 7, title: "Classic Solution Service Overview Panel", category: "property", imageUrl: "/images/gallery/gallery-07.jpg" },
  { id: 8, title: "Home Inspection Saves Money Tomorrow", category: "property", imageUrl: "/images/gallery/gallery-08.jpg" },
  { id: 9, title: "Pioneering Property Inspection in Saurashtra & Kutch", category: "property", imageUrl: "/images/gallery/gallery-09.jpg" },
  { id: 10, title: "Full Integration in Real Estate Value Chain", category: "property", imageUrl: "/images/gallery/gallery-10.jpg" },
  { id: 11, title: "Taking Possession of Your New Home?", category: "electrical", imageUrl: "/images/gallery/gallery-11.jpg" },
  { id: 12, title: "Leaks You Can't See Can Still Damage", category: "moisture", imageUrl: "/images/gallery/gallery-12.jpg" },
  { id: 13, title: "Professional Home Inspection — Saurashtra & Kutch", category: "property", imageUrl: "/images/gallery/gallery-13.jpg" },
  { id: 14, title: "From Damp Walls to Cracks — Hidden Leaks", category: "moisture", imageUrl: "/images/gallery/gallery-14.jpg" },
  { id: 15, title: "Detailed IR Moisture Inspection Report Extract", category: "thermal", imageUrl: "/images/gallery/gallery-15.jpg" },
  { id: 16, title: "Detect Hidden Moisture Early with Technology", category: "moisture", imageUrl: "/images/gallery/gallery-16.jpg" },
  { id: 17, title: "Water Leakage Detection — Thermal & Moisture", category: "thermal", imageUrl: "/images/gallery/gallery-17.jpg" },
  { id: 18, title: "Health & Safety Checkup of Homes & Offices", category: "property", imageUrl: "/images/gallery/gallery-18.jpg" },
  { id: 19, title: "Classic Solution x DMart Collaboration", category: "property", imageUrl: "/images/gallery/gallery-19.jpg" },
  { id: 20, title: "Know the Home Before You Accept or Buy It", category: "thermal", imageUrl: "/images/gallery/gallery-20.jpg" },
  { id: 21, title: "For Real Estate Developers, Builders & Architects", category: "property", imageUrl: "/images/gallery/gallery-21.jpg" },
  { id: 22, title: "MACJ - A Buyer's Choice Gujarat Regional Collaboration", category: "property", imageUrl: "/images/gallery/gallery-22.jpg" },
  { id: 23, title: "First Time in Saurashtra & Kutch — Building Audit", category: "property", imageUrl: "/images/gallery/gallery-23.jpg" },
  { id: 24, title: "All Types of Properties Inspected", category: "electrical", imageUrl: "/images/gallery/gallery-24.jpg" },
  { id: 25, title: "Property Inspection Benefits for Developers & Builders", category: "property", imageUrl: "/images/gallery/gallery-25.jpg" },
  { id: 26, title: "Latest Inspection Tools & Technologies Scope", category: "thermal", imageUrl: "/images/gallery/gallery-26.jpg" },
  { id: 27, title: "Is Your Home Roof Leaking?", category: "moisture", imageUrl: "/images/gallery/gallery-27.png" },
  { id: 28, title: "Unable to Track Down the Source of Water Seepage?", category: "moisture", imageUrl: "/images/gallery/gallery-28.png" },
  { id: 29, title: "Leading Energy & Infrastructure Inspection by 2030", category: "electrical", imageUrl: "/images/gallery/gallery-29.jpg" },
];

const categories = [
  { value: "all", label: "All Photos" },
  { value: "thermal", label: "Thermal Scans" },
  { value: "electrical", label: "Electrical" },
  { value: "moisture", label: "Moisture" },
  { value: "property", label: "Property Checks" },
];

export default function GalleryMasonry() {
  const [filter, setFilter] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const filteredItems = filter === "all"
    ? galleryItems
    : galleryItems.filter(item => item.category === filter);

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === 0 ? filteredItems.length - 1 : lightboxIndex - 1);
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === filteredItems.length - 1 ? 0 : lightboxIndex + 1);
  };

  return (
    <div className="w-full flex flex-col items-center gap-6 sm:gap-8">
      {/* Filter pills — scroll horizontally on mobile */}
      <div className="flex flex-nowrap sm:flex-wrap justify-start sm:justify-center gap-2 max-w-full w-full overflow-x-auto px-4 sm:px-6 pb-1 sm:pb-0 scroll-smooth">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => {
              setFilter(cat.value);
              setLightboxIndex(null);
            }}
            className={`whitespace-nowrap px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 shrink-0 cursor-pointer ${
              filter === cat.value
                ? "bg-primary text-white shadow-md scale-105"
                : "bg-brand-light text-brand-text hover:bg-brand-border/40 border border-brand-border/40"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <motion.div
        layout
        className="w-full grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6 px-4 sm:px-6 max-w-5xl"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, idx) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              onClick={() => setLightboxIndex(idx)}
              className={`relative overflow-hidden rounded-2xl aspect-[4/3] bg-white group cursor-pointer shadow-premium hover:shadow-premium-hover border border-brand-border/20 ${
                idx >= 6 && !isExpanded ? "hidden sm:block" : "block"
              }`}
            >
              <Image
                src={item.imageUrl}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-contain p-2 transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-primary/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-secondary font-bold text-xs uppercase tracking-widest">{item.category}</span>
                <h4 className="text-white text-base sm:text-lg font-bold font-display mt-1">{item.title}</h4>
                <div className="absolute top-4 right-4 h-8 w-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white scale-75 group-hover:scale-100 transition-transform duration-300">
                  <Maximize2 className="h-4 w-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredItems.length > 6 && (
        <div className="flex sm:hidden mt-2">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="px-8 py-3 bg-primary hover:bg-secondary text-white font-bold rounded-full transition-all shadow-md active:scale-95 text-xs uppercase tracking-wider"
          >
            {isExpanded ? "Show Less" : "Show All"}
          </button>
        </div>
      )}

      <AnimatePresence>
        {lightboxIndex !== null && filteredItems[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 backdrop-blur-md"
          >
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2.5 rounded-full transition-all cursor-pointer"
              aria-label="Close Lightbox"
            >
              <X className="h-6 w-6" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="absolute left-4 sm:left-6 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all cursor-pointer"
              aria-label="Previous Image"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <motion.div
              key={lightboxIndex}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[80vh] aspect-[4/3] sm:aspect-[16/10] overflow-hidden rounded-2xl bg-white"
            >
              <Image
                src={filteredItems[lightboxIndex].imageUrl}
                alt={filteredItems[lightboxIndex].title}
                fill
                className="object-contain p-2"
                priority
              />
            </motion.div>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center text-white max-w-xl">
              <h3 className="text-lg font-bold font-display">{filteredItems[lightboxIndex].title}</h3>
              <p className="text-xs sm:text-sm text-white/60 mt-1 uppercase tracking-widest">{filteredItems[lightboxIndex].category}</p>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute right-4 sm:right-6 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all cursor-pointer"
              aria-label="Next Image"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
