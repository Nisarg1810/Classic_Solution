"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  AlertTriangle,
  Building2,
  CheckCircle2,
  Compass,
  Droplets,
  Eye,
  Layers,
  MapPin,
  Search,
  ShieldCheck,
  Thermometer,
  Video,
  Wrench,
  X,
  ZoomIn,
} from "lucide-react";
import PageHero from "@/components/PageHero";

interface EvidenceImage {
  src: string;
  alt: string;
  caption: string;
}

const clientProblems = [
  "Heavy water dripping from ceiling at electric room.",
  "Isolated damp patches noted in ceiling of parking areas at basement.",
];

const affectedAreas = [
  "Ground Floor – Reception area",
  "Basement foyer area",
  "Ground Floor general toilet",
  "Panel room wall & floor",
];

const basementFindings = [
  "Water dripping from ceiling near right wall and electric room.",
  "Isolated damp patches noted in ceiling of parking areas.",
  "Presence of moisture found in ceiling of parking areas as confirmed by IR images.",
  "Heavy water dripping from ceiling near front wall and center at electric room.",
  "Presence of moisture found in ceiling, front wall and opposite side of front wall as confirmed by IR images.",
];

const basementImages: EvidenceImage[] = [
  {
    src: "/images/case-study/basement-ceiling-1.png",
    alt: "IR and visual image of moisture and dampness in ceiling at basement",
    caption: "Basement Ceiling — IR thermal scan & visual dampness comparison",
  },
  {
    src: "/images/case-study/basement-ceiling-2.png",
    alt: "IR and visual image of moisture in ceiling at basement parking",
    caption: "Basement Parking Ceiling — Moisture spread confirmed via IR imaging",
  },
  {
    src: "/images/case-study/basement-foyer.png",
    alt: "IR and visual image of moisture seepage in ceiling at basement foyer",
    caption: "Basement Foyer — Ceiling moisture seepage (IR vs. visual)",
  },
];

const groundFloorSections = [
  {
    area: "Reception Area",
    finding:
      "Presence of moisture spreading in opposite side of front wall as confirmed by IR images.",
    images: [
      {
        src: "/images/case-study/reception-wall.png",
        alt: "IR and visual image of water seepage in wall at ground floor reception area",
        caption: "Ground Floor Reception — Water seepage in opposite side of front wall",
      },
    ],
  },
  {
    area: "Passage Area",
    finding:
      "Presence of moisture found in floor near general toilet and panel room as confirmed by IR images.",
    images: [
      {
        src: "/images/case-study/toilet-panel-floor.png",
        alt: "IR and visual image of water seepage in floor at general toilet and panel room area",
        caption: "Passage Floor — Moisture near General Toilet & Panel Room",
      },
      {
        src: "/images/case-study/toilet-floor.png",
        alt: "IR and visual image of water seepage in floor at general toilet area",
        caption: "Passage Floor — Water seepage at General Toilet area",
      },
    ],
  },
  {
    area: "Panel Room",
    finding:
      "Presence of moisture found in right wall, back wall and floor as confirmed by IR images.",
    images: [
      {
        src: "/images/case-study/panel-room-wall.png",
        alt: "IR and visual image of water seepage in wall at panel room area",
        caption: "Panel Room — Moisture detected in wall & adjoining floor",
      },
    ],
  },
];

const generalToiletFindings = [
  "Water seepage from front and ledge wall near WC. Presence of moisture found in front wall and floor as confirmed by IR images.",
  "Gap between tiles joints at walls.",
  "Hollowness in floor tiles near right wall and left wall.",
];

const sourceHighlights = [
  "Source: Heavy moisture spreading from general bathroom (G.F.) to ceiling of basement and electric room as confirmed by IR images.",
  "Water spreading from concealed plumbing line in front and ledge wall near WC.",
  "Review & refitting with proper bed mortar and gap filling with epoxy based tiles grout by a skilled tile mason.",
];

export default function CaseStudiesPage() {
  const [lightboxImage, setLightboxImage] = useState<EvidenceImage | null>(null);

  return (
    <div className="relative w-full bg-brand-light min-h-screen pb-24">
      <PageHero
        badge="Case Study • Rajkot"
        title="Complex Water Leakage &"
        titleHighlight="Seepage Resolution"
        subtitle="Simple, Long-Term, Least Destructive & Low-Cost Solution — How Thermal Imaging Technology, Latest Tools, and a trained Home Inspection Team traced an elusive seepage source in a reputed property in Rajkot."
        breadcrumbs={[{ label: "Case Studies" }]}
      />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 mt-10 sm:mt-12 space-y-12">
        {/* Cover Banner & Metadata */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white border border-brand-border/30 rounded-3xl overflow-hidden shadow-sm"
        >
          <div className="relative w-full aspect-[16/7] sm:aspect-[16/6.5] bg-neutral-100">
            <Image
              src="/images/case-study/cover-banner.png"
              alt="Classic Solution Case Study — Complex Water Leakage & Seepage Problem in Rajkot"
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="p-6 sm:p-8 border-t border-brand-border/20">
            <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-brand-muted mb-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/5 text-primary font-semibold">
                <MapPin className="h-3.5 w-3.5 text-secondary" />
                Reputed Property, Rajkot
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 text-secondary font-semibold">
                <Thermometer className="h-3.5 w-3.5" />
                Infrared Thermal Imaging
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-semibold">
                <ShieldCheck className="h-3.5 w-3.5" />
                Least Destructive &amp; Low Cost
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold font-display text-primary mb-3">
              Why Team Classic Solution Home Inspections Was Summoned?
            </h2>
            <p className="text-sm sm:text-base text-brand-text leading-relaxed font-light">
              There was a persistent problem of water leakage in this building. It had past leakage
              problems — though some repairs were carried out earlier, the issues were never
              properly rectified. This led to both a waste of time and money, and most importantly,
              adverse effects on human health and the shelf life of the structure.
            </p>
          </div>
        </motion.section>

        {/* Initial Problems & Affected Areas */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-red-100 rounded-3xl p-6 sm:p-8 shadow-sm">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-700 bg-red-50 px-3 py-1 rounded-full mb-4">
              <AlertTriangle className="h-3.5 w-3.5" />
              Client Challenges
            </div>
            <h3 className="text-lg sm:text-xl font-bold font-display text-primary mb-4">
              Problems Faced by the Client
            </h3>
            <ul className="space-y-3">
              {clientProblems.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 p-3.5 rounded-2xl bg-red-50/50 border border-red-100 text-sm text-brand-text"
                >
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-red-600 text-white text-xs font-bold flex items-center justify-center mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-brand-border/30 rounded-3xl p-6 sm:p-8 shadow-sm">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary bg-primary/5 px-3 py-1 rounded-full mb-4">
              <Building2 className="h-3.5 w-3.5 text-secondary" />
              Observations
            </div>
            <h3 className="text-lg sm:text-xl font-bold font-display text-primary mb-4">
              Affected Areas Along the Same Wall
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {affectedAreas.map((area, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-brand-light border border-brand-border/30 text-sm font-medium text-primary"
                >
                  <Droplets className="h-4 w-4 text-secondary flex-shrink-0" />
                  <span>{area}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Basement & Basement Foyer Area */}
        <section className="bg-white border border-brand-border/30 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-secondary bg-secondary/10 px-3 py-1 rounded-full mb-3">
              <Eye className="h-3.5 w-3.5" />
              Zone 01 • Basement Investigation
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-display text-primary">
              Basement &amp; Basement Foyer Area
            </h2>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {basementFindings.map((finding, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 p-3.5 rounded-2xl bg-brand-light/70 border border-brand-border/20 text-sm text-brand-text"
              >
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center mt-0.5">
                  {idx + 1}
                </span>
                <span>{finding}</span>
              </li>
            ))}
          </ol>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
            {basementImages.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setLightboxImage(img)}
                className="group text-left bg-brand-light/50 border border-brand-border/30 rounded-2xl overflow-hidden hover:shadow-premium transition-all"
              >
                <div className="relative aspect-[16/10] bg-white overflow-hidden">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-primary/80 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="h-3.5 w-3.5" />
                  </span>
                </div>
                <p className="p-3 text-xs font-medium text-primary leading-snug border-t border-brand-border/20">
                  {img.caption}
                </p>
              </button>
            ))}
          </div>
        </section>

        {/* Ground Floor – Reception, Passage & Panel Room */}
        <section className="bg-white border border-brand-border/30 rounded-3xl p-6 sm:p-8 shadow-sm space-y-8">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-secondary bg-secondary/10 px-3 py-1 rounded-full mb-3">
              <Layers className="h-3.5 w-3.5" />
              Zone 02 • Ground Floor Investigation
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-display text-primary">
              Ground Floor – General Toilet, Reception Area &amp; Panel Room
            </h2>
          </div>

          <div className="space-y-8">
            {groundFloorSections.map((sec, idx) => (
              <div
                key={idx}
                className="p-5 sm:p-6 rounded-2xl bg-brand-light/60 border border-brand-border/25 space-y-4"
              >
                <div>
                  <h3 className="text-base sm:text-lg font-bold font-display text-primary">
                    {sec.area}
                  </h3>
                  <p className="text-sm text-brand-text mt-1 font-light">{sec.finding}</p>
                </div>

                <div
                  className={`grid grid-cols-1 ${
                    sec.images.length > 1 ? "md:grid-cols-2" : "md:grid-cols-1 max-w-2xl"
                  } gap-4`}
                >
                  {sec.images.map((img, iIdx) => (
                    <button
                      key={iIdx}
                      type="button"
                      onClick={() => setLightboxImage(img)}
                      className="group text-left bg-white border border-brand-border/30 rounded-2xl overflow-hidden hover:shadow-premium transition-all"
                    >
                      <div className="relative aspect-[16/9] bg-white overflow-hidden">
                        <Image
                          src={img.src}
                          alt={img.alt}
                          fill
                          className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <span className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-primary/80 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                          <ZoomIn className="h-3.5 w-3.5" />
                        </span>
                      </div>
                      <p className="p-3 text-xs font-medium text-primary border-t border-brand-border/20">
                        {img.caption}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* General Toilet & Tile/Plumbing Defects */}
        <section className="bg-white border border-brand-border/30 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-secondary bg-secondary/10 px-3 py-1 rounded-full mb-3">
              <Search className="h-3.5 w-3.5" />
              Zone 03 • Wet-Area Pinpointing
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-display text-primary">
              General Toilet – Concealed Plumbing &amp; Tile Joint Findings
            </h2>
          </div>

          <ul className="space-y-2.5">
            {generalToiletFindings.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 p-3.5 rounded-2xl bg-blue-50/50 border border-blue-100 text-sm text-brand-text"
              >
                <CheckCircle2 className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="grid grid-cols-1 gap-6">
            <button
              type="button"
              onClick={() =>
                setLightboxImage({
                  src: "/images/case-study/wc-concealed-plumbing.png",
                  alt: "IR and visual image of moisture spreading from concealed plumbing line near WC",
                  caption:
                    "General Toilet — Moisture spreading from concealed plumbing line in front and ledge wall near WC",
                })
              }
              className="group text-left bg-brand-light/50 border border-brand-border/30 rounded-2xl overflow-hidden hover:shadow-premium transition-all flex flex-col"
            >
              <div className="relative w-full aspect-[16/9] min-h-[280px] sm:min-h-[360px] bg-white">
                <Image
                  src="/images/case-study/wc-concealed-plumbing.png"
                  alt="IR and visual image of moisture spreading from concealed plumbing line near WC"
                  fill
                  className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute top-3 right-3 p-2 rounded-full bg-primary/80 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="h-4 w-4" />
                </span>
              </div>
              <p className="p-3.5 text-xs sm:text-sm font-medium text-primary border-t border-brand-border/20">
                IR vs. Visual — Concealed plumbing line in front &amp; ledge wall near WC
              </p>
            </button>

            <button
              type="button"
              onClick={() =>
                setLightboxImage({
                  src: "/images/case-study/toilet-tile-gaps.png",
                  alt: "Gaps between tile joints on walls and hollowness in floor tiles",
                  caption:
                    "General Toilet — Gaps between tile joints on front/left/right walls and floor tile hollowness",
                })
              }
              className="group text-left bg-brand-light/50 border border-brand-border/30 rounded-2xl overflow-hidden hover:shadow-premium transition-all flex flex-col"
            >
              <div className="relative w-full aspect-[16/6] min-h-[240px] sm:min-h-[320px] bg-white">
                <Image
                  src="/images/case-study/toilet-tile-gaps.png"
                  alt="Gaps between tile joints on walls and hollowness in floor tiles"
                  fill
                  className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute top-3 right-3 p-2 rounded-full bg-primary/80 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="h-4 w-4" />
                </span>
              </div>
              <p className="p-3.5 text-xs sm:text-sm font-medium text-primary border-t border-brand-border/20">
                Visual Defects — Tile joint gaps near floor &amp; hollowness in floor tiles near right wall
              </p>
            </button>
          </div>
        </section>

        {/* Tracking the Source + Video */}
        <section className="bg-white border border-brand-border/30 rounded-3xl p-6 sm:p-8 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                <Compass className="h-3.5 w-3.5" />
                Root Cause Confirmed
              </div>
              <h2 className="text-xl sm:text-2xl font-bold font-display text-primary">
                Tracking the Source
              </h2>

              <div className="space-y-3">
                {sourceHighlights.map((text, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3.5 rounded-2xl bg-emerald-50/60 border border-emerald-100 text-sm text-brand-text"
                  >
                    <Wrench className="h-4 w-4 text-emerald-700 flex-shrink-0 mt-0.5" />
                    <span>{text}</span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  setLightboxImage({
                    src: "/images/case-study/source-ir-plumbing.png",
                    alt: "Close-up IR image of moisture spreading from concealed plumbing line in front and ledge wall near WC",
                    caption:
                      "Close-up IR Scan — Moisture spreading from concealed plumbing line in front and ledge wall near WC",
                  })
                }
                className="group w-full text-left bg-brand-light/60 border border-brand-border/30 rounded-2xl overflow-hidden hover:shadow-premium transition-all"
              >
                <div className="relative aspect-[16/9] bg-white">
                  <Image
                    src="/images/case-study/source-ir-plumbing.png"
                    alt="Close-up IR image of moisture spreading from concealed plumbing line in front and ledge wall near WC"
                    fill
                    className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-primary/80 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="h-3.5 w-3.5" />
                  </span>
                </div>
                <p className="p-3 text-xs font-medium text-primary border-t border-brand-border/20">
                  Close-up IR Thermal Image — Concealed plumbing line in front &amp; ledge wall near WC
                </p>
              </button>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                <Video className="h-4 w-4 text-secondary" />
                On-Site Verification Video
              </div>
              <div className="rounded-2xl overflow-hidden border border-brand-border/30 bg-black shadow-sm">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full max-h-[460px] object-contain"
                >
                  <source src="/images/case-study/source-inspection-video.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
              <p className="text-xs text-brand-muted leading-relaxed">
                Targeted opening at the pinpointed concealed plumbing joint confirmed the exact
                leakage source without unnecessary demolition.
              </p>
            </div>
          </div>
        </section>

        {/* The Main Essence & Conclusion */}
        <section className="bg-primary text-white rounded-3xl p-6 sm:p-10 shadow-premium relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(227,0,22,0.18),transparent_60%)] pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-4">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-secondary bg-secondary/15 border border-secondary/30 px-3 py-1 rounded-full">
                Simple &amp; Low Cost Solutions
              </span>
              <h2 className="text-xl sm:text-2xl font-bold font-display leading-snug">
                The Main Essence of Moisture Inspection
              </h2>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-light">
                Before anything and everything, the source needs to be repaired. During this
                investigation, the source of leakage was traced to a concealed plumbing line within
                the ledge wall. Water migrated from the source through interconnected building
                elements, resulting in moisture intrusion and seepage affecting multiple areas,
                including the passage flooring, panel room, and basement ceiling.
              </p>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-light">
                This case highlights the importance of systematic investigation, accurate source
                tracing, professional technical assessment, and the use of advanced diagnostic
                technology to identify the actual cause of moisture-related defects and recommend
                targeted corrective measures.
              </p>
              <p className="text-sm font-semibold text-white">
                At Classic Solution, we believe that identifying the source is the first step toward
                an effective and lasting solution.
              </p>

              <div className="pt-4 border-t border-white/15 space-y-1 text-xs sm:text-sm text-white/90">
                <p className="font-bold text-secondary">Inspected Once – Inspected Right</p>
                <p>Long Term Solution – Low Cost of Repair – Least Destruction</p>
                <p className="text-white/75">
                  We ensure Long, Safe &amp; Healthy Life of your Dream Homes
                </p>
              </div>

              <div className="pt-4 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-secondary hover:bg-secondary-light text-white text-xs font-bold rounded-full transition-all uppercase tracking-wider"
                >
                  <span>Book an Inspection</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/services/moisture-damp"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-full transition-all uppercase tracking-wider border border-white/20"
                >
                  <span>Moisture &amp; Damp Service</span>
                </Link>
              </div>
            </div>

            <div className="md:col-span-4 flex justify-center">
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 bg-white rounded-3xl p-4 shadow-lg">
                <Image
                  src="/images/case-study/cs-magnifier-logo.png"
                  alt="Classic Solution Home Inspection"
                  fill
                  className="object-contain p-3"
                />
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Lightbox Modal for Thermal & Visual Evidence */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Close image preview"
                className="absolute top-3 right-3 z-10 p-2 rounded-full bg-primary text-white hover:bg-secondary transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="relative w-full aspect-[16/10] bg-neutral-50">
                <Image
                  src={lightboxImage.src}
                  alt={lightboxImage.alt}
                  fill
                  className="object-contain p-3"
                />
              </div>
              <div className="p-4 border-t border-brand-border/20 bg-white">
                <p className="text-sm font-semibold text-primary">{lightboxImage.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
