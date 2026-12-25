"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";

import HeroSlider from "@/components/HeroSlider";
import Testimonials from "@/components/Testimonials";
import ClientLogos from "@/components/ClientLogos";
import HomeInquirySection from "@/components/HomeInquirySection";
import FeaturedVideos from "@/components/FeaturedVideos";
import LatestUpdates from "@/components/LatestUpdates";
import HowItWorksSection from "@/components/HowItWorksSection";

const stats = [
  { value: "8,000+", label: "Inspections Completed" },
  { value: "10+ Cities", label: "PAN India Presence" },
  { value: "InterNACHI", label: "USA Affiliation" },
  { value: "100%", label: "Non-Invasive Diagnostics" },
];

const homeHighlights = [
  {
    title: "Protect your most important investment",
    desc: "A pre-purchase inspection helps uncover seepage, cracks, poor finishing, and hidden service issues before they become expensive surprises.",
    image: "/images/home_highlights/1.jpeg",
    link: "/services/serving-the-entire-real-estate-value-chain",
  },
  {
    title: "Professional Home Inspections Services",
    desc: "We visually examine accessible areas, systems, and components with specialized tools and software-driven reporting.",
    image: "/images/home_highlights/2.png",
    link: "/services/home-inspection",
  },
  {
    title: "Win - Win for all Stake Holders",
    desc: "Buyers, sellers, builders, agents, and lenders all make better decisions when the property's real condition is known.",
    image: "/images/home_highlights/3.png",
    link: "/services/stakeholder-benefits",
  },
  {
    title: "Advantage RERA",
    desc: "RERA improves transparency and accountability, and inspections support defect documentation and due diligence.",
    image: "/images/home_highlights/advantage-rera.png",
    wrapperClass: "bg-white p-4",
    imageClass: "object-contain transition-transform duration-500 group-hover:scale-105",
    link: "/rera",
  },
  {
    title: "Company Vision",
    desc: "To make property buying safer and more transparent across India through trained inspectors and consistent quality standards.",
    image: "/images/home_highlights/company-vision.png",
    link: "/about/vision",
  },
  {
    title: "NRI Property Care",
    desc: "We help NRIs monitor, maintain, and protect their properties in India with periodic inspection reports, so you stay informed no matter where you are.",
    image: "/images/home_highlights/nri-property-care.png",
    imageClass: "object-cover scale-[1.06] transition-transform duration-500 group-hover:scale-110",
    link: "/services/nri-property-care",
  },
];

const coverageCategories = [
  {
    id: "elements",
    label: "Inspection Elements & Systems",
    items: [
      { name: "Walls, Ceilings & Floors", image: "/images/coverage/5.png" },
      { name: "Plumbing & Drainage", image: "/images/coverage/6.png" },
      { name: "Damp, Seepage & Leakage", image: "/images/coverage/7.png" },
      { name: "Doors & Windows", image: "/images/coverage/8.png" },
      { name: "Electrical & Safety", image: "/images/coverage/9.png" },
      { name: "Fittings & Fixtures", image: "/images/coverage/10.png" },
    ],
  },
  {
    id: "property-types",
    label: "Property Types",
    items: [
      { name: "Homes, Villas & Apartments", image: "/images/coverage/11.png" },
      { name: "Residential Complexes", image: "/images/coverage/12.png" },
      { name: "Offices & Commercial", image: "/images/coverage/13.png" },
      { name: "Hotels & Resorts", image: "/images/coverage/14.png" },
      { name: "Schools & Institutions", image: "/images/coverage/15.png" },
      { name: "Hospitals & Healthcare Facilities", image: "/images/coverage/16.png" },
      { name: "Retail Stores & Malls", image: "/images/coverage/17.png" },
      { name: "Developer Projects", image: "/images/coverage/18.png" },
      { name: "Older & Heritage Properties", image: "/images/coverage/19.png" },
    ],
  },
];

const alliances = [
  {
    name: "Magicbricks Alliance",
    desc: "Classic Solution has partnered with Magicbricks (India's leading property portal) to offer exclusive, trusted home inspection services to premium buyers and renters.",
    logo: "https://macj-abuyerschoice.com/wp-content/uploads/2021/03/magicbricks.jpg",
    link: "/news#magicbricks"
  },
  {
    name: "Pidilite Alignment",
    desc: "Aligned with Pidilite Industries (makers of Dr. Fixit) to offer professional thermal imaging-based seepage and dampness inspections with expert repair consulting.",
    logo: "https://macj-abuyerschoice.com/wp-content/uploads/2023/08/1-2.png",
    link: "/news#pidilite"
  }
];

const videosList = [
  {
    title: "Classic Solution Corporate Overview",
    desc: "Learn about the USA-India franchise alignment and our vision to create a safer property market.",
    embedId: "example1", // standard layout
    duration: "2:45"
  },
  {
    title: "Live Seepage Detection Demo",
    desc: "Watch our engineers detect hidden bathroom wall leakages using thermal infrared scanners.",
    embedId: "example2",
    duration: "4:20"
  },
  {
    title: "Step-by-Step Home Inspection Process",
    desc: "A walkthrough of our 150+ point property health checklist from exterior envelope to switchboards.",
    embedId: "example3",
    duration: "5:12"
  }
];

export default function Home() {
  const [activeTab, setActiveTab] = useState("elements");

  const activeCategory = coverageCategories.find(c => c.id === activeTab) || coverageCategories[0];
  const items = activeCategory.items;

  return (
    <div className="relative w-full">

      {/* -- 1. HERO SLIDER -- */}
      <HeroSlider />



      {/* -- 3. HOME HIGHLIGHTS -- */}
      <section className="py-6 sm:py-10 bg-brand-light px-4 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-5xl">

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6">
            {homeHighlights.map((item, idx) => (
              <div
                key={idx}
                className="bg-white border border-brand-border/30 rounded-3xl overflow-hidden shadow-premium hover:shadow-premium-hover transition-all duration-300 group hover:-translate-y-1 flex flex-col"
              >
                <div className={`relative aspect-[4/3] overflow-hidden ${item.wrapperClass || "bg-brand-light"}`}>
                  <div className="relative h-full w-full">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className={item.imageClass || "object-cover transition-transform duration-500 group-hover:scale-105"}
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 20vw"
                      unoptimized
                    />
                  </div>
                </div>
                <div className="p-3 sm:p-4 flex flex-col flex-1 items-center text-center">
                  <h3 className="text-sm font-bold font-display text-primary mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-brand-text leading-relaxed font-light mb-4 flex-1">
                    {item.desc}
                  </p>
                  <Link
                    href={item.link}
                    className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-secondary hover:text-secondary-light uppercase tracking-wider mt-auto transition-colors group/link"
                  >
                    <span>Read Details</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -- 4.5. FEATURED VIDEOS -- */}
      <FeaturedVideos />

      {/* -- 5. INSPECTION COVERAGE -- */}
      <section className="py-14 sm:py-20 bg-[#f6f8fb] px-6 sm:px-10 lg:px-16 border-t border-brand-border/20">
        <div className="mx-auto max-w-6xl">
          {/* Centered Heading */}
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-secondary">
              Inspection Coverage
            </h2>
            <p className="text-lg sm:text-2xl font-extrabold font-display text-primary mt-1">
              What We Inspect in Your Property?
            </p>
            <p className="text-xs sm:text-sm text-brand-muted mt-2 font-light">
              From Homes to Large Properties. We Inspect Across the Property Ecosystem.
            </p>
          </div>

          {/* Centered Pill Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
            {coverageCategories.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-5 py-2.5 rounded-lg text-xs font-bold transition-all duration-200 ${
                    isSelected
                      ? "bg-primary text-white shadow-sm"
                      : "bg-white text-primary border border-gray-200 hover:border-primary/40"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Cards Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className={
                activeTab === "elements"
                  ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                  : "flex flex-wrap justify-center gap-5"
              }
            >
              {items.map((item) => (
                <div
                  key={item.name}
                  className={
                    activeTab === "elements"
                      ? "bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col"
                      : "w-full sm:w-[calc(50%-10px)] md:w-[calc(33.333%-14px)] lg:w-[calc(20%-16px)] bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col"
                  }
                >
                  <div
                    className={`relative w-full overflow-hidden bg-neutral-100 ${
                      activeTab === "elements" ? "aspect-[16/10]" : "aspect-[4/3]"
                    }`}
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      unoptimized
                    />
                  </div>
                  <div
                    className={`p-4 bg-white flex-1 flex items-center ${
                      activeTab === "property-types" ? "justify-center text-center" : "justify-start text-left"
                    }`}
                  >
                    <span className="text-sm font-bold text-primary group-hover:text-secondary transition-colors leading-snug">
                      {item.name}
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>







      {/* -- 9. InterNACHI BANNER -- */}
      <section className="py-14 sm:py-20 bg-white px-4 sm:px-10 lg:px-20 border-t border-brand-border/20">
        <div className="mx-auto max-w-3xl text-center flex flex-col items-center gap-6">
          <div className="relative h-44 w-44 sm:h-48 sm:w-48">
            <Image
              src="/images/internachi-badge.png"
              alt="InterNACHI Certified Badge"
              fill
              className="object-contain"
              unoptimized
            />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-primary leading-snug text-center">
            International Affiliation with InterNACHI
          </h2>
          <div className="flex flex-col gap-4 text-sm sm:text-base md:text-lg text-brand-text leading-relaxed font-normal text-center max-w-lg mx-auto">
            <p>
              International Association of Certified Home Inspectors(InterNACHI), is the world's largest inspection trade association. Based in the United States, InterNACHI is both non-profit and federally tax-exempt, and operates in 65 different countries and nine languages. InterNACHI is the inspection industry's largest provider of education and training.
            </p>
            <p className="font-semibold text-secondary text-base sm:text-lg md:text-xl">
              We are the proud member of InterNACHI...
            </p>
          </div>
          <Link
            href="/about/internachi"
            className="px-6 py-2.5 bg-secondary hover:bg-secondary-light text-white font-bold rounded-full shadow-md hover:shadow-lg transition-all duration-300 text-xs uppercase tracking-wider mt-2"
          >
            Learn More
          </Link>
        </div>
      </section>

      {/* -- 9.2. HOW IT WORKS -- */}
      <HowItWorksSection />

      {/* -- 9.5. LATEST UPDATES -- */}
      <LatestUpdates />

      {/* -- 10. TESTIMONIALS -- */}
      <section className="py-14 sm:py-20 bg-white px-4 sm:px-10 lg:px-20">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-secondary font-bold tracking-wider uppercase text-xs sm:text-sm">Client Reviews</span>
          <h2 className="text-2xl sm:text-4xl font-extrabold font-display text-primary mt-2">What Our Clients Say</h2>
          <p className="text-brand-muted mt-3 text-xs sm:text-sm leading-relaxed font-light">
            Real feedback from homeowners, builders, and developers who verified property quality through our inspections.
          </p>
        </div>
        <Testimonials />
      </section>

      {/* -- 10.5 CLIENT LOGOS -- */}
      <ClientLogos />

      {/* -- 11. INQUIRY SECTION -- */}
      <HomeInquirySection />

    </div>
  );
}
