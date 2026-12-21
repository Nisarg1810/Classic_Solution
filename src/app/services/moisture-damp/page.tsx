"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Home,
  Droplets,
  CloudRain,
  Bath,
  Building2,
  AlertTriangle,
  Bug,
  Paintbrush,
  Zap,
  Wind,
  Wrench,
  Layers,
  AppWindow,
  Umbrella,
  GitBranch,
  Fan,
  Search,
  FileText,
  Compass,
  Camera,
  CheckCircle2,
  ClipboardCheck,
  Award,
  Plus,
  Minus,
} from "lucide-react";
import PageHero from "@/components/PageHero";

const portfolioList = [
  "1 Bed-room apartment to a 20 Bed-room palace type Bungalow",
  "to the projects of leading Real Estate Developers",
  "to Offices, Hospitals, Malls, Warehouses, Factories",
  "to 5 star Hotels",
  "to Properties of India’s top Businessmen & Celebrities.",
];

const commonSigns = [
  {
    icon: Droplets,
    title: "Damp Patches, Peeling or Recurring Damp",
    desc: "Dark patches, peeling paint, damaged plaster or recurring damp.",
    image: "/images/moisture/sign-damp-patches.png",
  },
  {
    icon: CloudRain,
    title: "Ceiling Seepage or Dripping",
    desc: "Water stains, dampness or active dripping.",
    image: "/images/moisture/sign-ceiling-seepage.png",
  },
  {
    icon: Bath,
    title: "Bathroom, Kitchen or Wet-Area Leakage",
    desc: "Seepage or moisture around wet areas.",
    image: "/images/moisture/sign-wet-area-leakage.png",
  },
  {
    icon: Building2,
    title: "External Wall, Facade or Window Seepage",
    desc: "Damp around external walls, facades, windows or openings.",
    image: "/images/moisture/sign-external-facade.png",
  },
  {
    icon: AlertTriangle,
    title: "Mould, Discolouration or Musty Odour",
    desc: "Black / greenish spots, discolouration or unexplained damp smell.",
    image: "/images/moisture/sign-mould-odour.png",
  },
  {
    icon: Bug,
    title: "Termite Activity",
    desc: "Termite presence or damage that may be associated with persistent moisture.",
    image: "/images/moisture/sign-termite-activity.png",
  },
];

const whyNotIgnore = [
  {
    icon: Paintbrush,
    title: "Damage to Property & Finishes",
    desc: "Persistent moisture can damage paint, plaster, woodwork, cabinetry and other building finishes.",
    image: "/images/moisture/why-property-damage.png",
  },
  {
    icon: Zap,
    title: "Electrical & Mechanical Problems",
    desc: "Moisture can damage electrical and mechanical systems, causing malfunction & safety concerns.",
    image: "/images/moisture/why-electrical-problems.png",
  },
  {
    icon: Wind,
    title: "Impact on Indoor Air & Human Health",
    desc: "Persistent dampness and mould can affect the indoor environment and are associated with respiratory symptoms, allergies and asthma.",
    image: "/images/moisture/why-health-impact.png",
  },
];

const possibleSources = [
  {
    icon: Wrench,
    title: "Plumbing Leakage",
    desc: "Concealed pipes, joints, fittings or drain lines.",
    image: "/images/moisture/source-plumbing.png",
  },
  {
    icon: Bath,
    title: "Bathrooms, Kitchens & Wet Areas",
    desc: "Waterproofing, tile joints, floor traps or plumbing connections.",
    image: "/images/moisture/source-wet-areas.png",
  },
  {
    icon: Layers,
    title: "External Walls & Facades",
    desc: "Cracks, joints, porous surfaces or failed sealants.",
    image: "/images/moisture/source-external-walls.png",
  },
  {
    icon: AppWindow,
    title: "Windows & Openings",
    desc: "Gaps around frames, sill joints or external sealing.",
    image: "/images/moisture/source-windows.png",
  },
  {
    icon: Umbrella,
    title: "Terraces, Roofs & Balconies",
    desc: "Waterproofing failure, drainage or surface defects.",
    image: "/images/moisture/source-terraces.png",
  },
  {
    icon: GitBranch,
    title: "Shafts, Ducts & Concealed Services",
    desc: "Water movement through concealed service routes.",
    image: "/images/moisture/source-shafts.png",
  },
  {
    icon: Fan,
    title: "AC Installations & Drain Lines",
    desc: "Condensate leakage, blocked drains or inadequate insulation.",
    image: "/images/moisture/source-ac-drains.png",
  },
  {
    icon: Wind,
    title: "Ventilation / High Humidity",
    desc: "Poor air movement, humidity or condensation-related moisture.",
    image: "/images/moisture/source-ventilation.png",
  },
];

const threeDs = [
  {
    num: "01",
    icon: Search,
    title: "Detect",
    desc: "Identify issues through systematic inspection, experience and relevant tools.",
  },
  {
    num: "02",
    icon: FileText,
    title: "Describe",
    desc: "Document the issue, likely source where identifiable, supported by observations & photographs.",
  },
  {
    num: "03",
    icon: Compass,
    title: "Direct",
    desc: "Recommend the next step – rectification, further investigation, specialist attention or monitoring, as needed.",
  },
];

const deliverables = [
  {
    icon: Compass,
    title: "Source / Probable Pathway",
    desc: "Identification of the source or likely moisture pathway to the level supported by the evidence.",
    image: "/images/moisture/deliverable-pathway.png",
  },
  {
    icon: Camera,
    title: "Relevant Evidence",
    desc: "Photographs, moisture readings, thermal images and site observations where applicable.",
    image: "/images/moisture/deliverable-evidence.png",
  },
  {
    icon: CheckCircle2,
    title: "Corrective Direction",
    desc: "Clear guidance on areas requiring repair, further investigation, specialist attention or monitoring.",
    image: "/images/moisture/deliverable-direction.png",
  },
  {
    icon: ClipboardCheck,
    title: "Documented Findings",
    desc: "A structured professional inspection report.",
    image: "/images/moisture/deliverable-findings.png",
  },
];

const whyClassicFeatures = [
  {
    icon: Search,
    title: "Evidence-Led Assessment",
    desc: "Findings supported by systematic assessment, relevant evidence and professional judgement.",
  },
  {
    icon: Award,
    title: "Experienced People & Technology",
    desc: "Experienced inspectors supported by relevant tools where appropriate.",
  },
  {
    icon: FileText,
    title: "Structured Reporting",
    desc: "Photo-documented findings with clear observations and practical next steps.",
  },
];

const moistureFaqs = [
  {
    question: "Can thermal imaging find a leakage without breaking walls?",
    answer:
      "Thermal imaging can help identify surface-temperature patterns associated with moisture, but it does not see through walls or directly show the source of every leak. Classic Solution uses it where appropriate together with visual inspection, moisture readings, site history and surrounding conditions.",
  },
  {
    question: "Do you inspect only the visible damp patch?",
    answer:
      "No. The visible patch may only be the affected area. Within the agreed scope and available access, the inspection also considers relevant surrounding areas and possible moisture pathways.",
  },
  {
    question: "Can Classic Solution identify the source in most cases?",
    answer:
      "Yes, in most cases. Classic Solution uses a structured diagnostic process combining site assessment, moisture readings, thermal imaging where relevant and inspector experience to identify the source or probable moisture pathway. In a small number of concealed, intermittent or access-restricted cases, the source may not be conclusively established during the first visit; additional access or targeted testing may sometimes be needed before the source can be confirmed.",
  },
  {
    question: "How is this different from calling a plumber or waterproofing contractor?",
    answer:
      "A plumber or waterproofing contractor is generally engaged to repair a suspected problem. Classic Solution's diagnosis-first approach begins by understanding the symptom, inspecting relevant areas, collecting evidence and assessing the source / pathway before defining the corrective direction.",
  },
  {
    question: "Does Classic Solution also undertake damp / waterproofing repair work?",
    answer:
      "Where appropriate and under a separately agreed scope, Classic Solution may arrange corrective / waterproofing work under its supervision. The diagnostic process comes first so that the proposed repair scope is based on inspection findings rather than only on the visible symptom.",
  },
  {
    question: "Will you need access to the adjoining or upper property?",
    answer:
      "Sometimes. Moisture can originate from an adjoining bathroom, upper floor, shaft, facade, terrace or another area outside the affected room. Access to those areas can materially improve source identification.",
  },
];

export default function ServicesMoistureDamp() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="relative w-full bg-brand-light min-h-screen pb-20">
      {/* Page Hero */}
      <PageHero
        badge="Seepage Diagnostics"
        title="Moisture/ Damp / Leakage / Seepage Inspections with Solutions through"
        titleHighlight="Thermal Imaging Technology"
        breadcrumbs={[{ label: "Services", href: "/services" }, { label: "Moisture & Damp" }]}
        subtitle="Non-destructive infrared thermography and moisture mapping to trace the root source of dampness and seepage before you spend on repairs."
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 mt-10 flex flex-col gap-10 sm:gap-14">
        {/* 1. Hero Banner Image + Specialist Intro */}
        <div className="flex flex-col gap-6">
          <div className="w-full rounded-2xl overflow-hidden shadow-sm border border-brand-border/40 bg-white">
            <Image
              src="/images/moisture_1.png"
              alt="Moisture damp banner"
              width={4052}
              height={1565}
              className="w-full h-auto"
              priority
              unoptimized
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-brand-border/30 rounded-2xl p-6 shadow-sm">
              <h2 className="text-base sm:text-lg font-bold text-primary font-display mb-2">
                Moisture or Dampness in a property is a Silent Killer
              </h2>
              <p className="text-xs sm:text-sm text-brand-muted font-light leading-relaxed">
                It is as destructive to a property as cancer is to the human body — the single most important agent of building deterioration, affecting external &amp; internal surfaces as well as electrical and mechanical systems.
              </p>
            </div>

            <div className="bg-white border border-brand-border/30 rounded-2xl p-6 shadow-sm">
              <h2 className="text-base sm:text-lg font-bold text-primary font-display mb-2">
                Your Property&apos;s Specialist Doctor
              </h2>
              <p className="text-xs sm:text-sm text-brand-muted font-light leading-relaxed">
                Almost all properties in India, whether new or old, face damage from moisture, damp, seepage, or leakage. We identify the exact source non-destructively so the problem does not keep returning.
              </p>
            </div>
          </div>
        </div>

        {/* 2. Common Signs of Damp & Seepage */}
        <section className="bg-white border border-brand-border/30 rounded-3xl p-6 sm:p-10 shadow-sm">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-secondary font-bold tracking-wider uppercase text-xs sm:text-sm">
              Common Signs of Damp &amp; Seepage
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-primary mt-2">
              Does This Look Familiar?
            </h2>
            <p className="text-xs sm:text-sm text-brand-muted mt-2 font-light">
              You do not need to know the cause. Start with what you can see.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {commonSigns.map((item) => (
              <div
                key={item.title}
                className="bg-brand-light border border-brand-border/40 rounded-2xl overflow-hidden hover:border-secondary/50 transition-all flex flex-col group"
              >
                <div className="relative aspect-[16/10] w-full bg-neutral-100 border-b border-brand-border/40 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    unoptimized
                  />
                </div>

                <div className="p-5 flex flex-col gap-2">
                  <h3 className="text-sm sm:text-base font-bold text-primary font-display leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-brand-muted leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Why It Should Not Be Ignored? */}
        <section className="flex flex-col gap-6">
          <div className="w-full rounded-2xl overflow-hidden shadow-sm border border-brand-border/40 bg-white">
            <Image
              src="/images/moisture_3.png"
              alt="Moisture a silent demon"
              width={4124}
              height={1136}
              className="w-full h-auto"
              unoptimized
            />
          </div>

          <div className="bg-white border border-brand-border/30 rounded-3xl p-6 sm:p-10 shadow-sm">
            <div className="text-center max-w-3xl mx-auto mb-8">
              <span className="text-secondary font-bold tracking-wider uppercase text-xs sm:text-sm">
                Why It Should Not Be Ignored?
              </span>
              <h2 className="text-xl sm:text-3xl font-extrabold font-display text-primary mt-2 leading-snug">
                The visible damp tells you where the problem appeared – not necessarily where it started.
              </h2>
              <p className="text-xs sm:text-sm text-brand-muted mt-3 font-light leading-relaxed">
                Applicable across homes, apartments, bungalows, offices, hotels, retail, hospitals, warehouses, factories, commercial properties and common areas.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {whyNotIgnore.map((item) => (
                <div
                  key={item.title}
                  className="bg-brand-light border border-brand-border/40 rounded-2xl overflow-hidden flex flex-col group"
                >
                  <div className="relative aspect-[16/10] w-full bg-neutral-100 border-b border-brand-border/40 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                      unoptimized
                    />
                  </div>

                  <div className="p-5 flex flex-col gap-2">
                    <h3 className="text-sm sm:text-base font-bold text-primary font-display">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-brand-muted leading-relaxed font-light">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Possible Sources of Damp, Seepage & Leakage */}
        <section className="bg-white border border-brand-border/30 rounded-3xl p-6 sm:p-10 shadow-sm">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <span className="inline-block bg-secondary/10 text-secondary font-bold tracking-wider uppercase text-[11px] sm:text-xs px-4 py-1.5 rounded-full mb-3">
              The Damp Patch May Not Be the Source
            </span>
            <h2 className="text-xl sm:text-3xl font-extrabold font-display text-primary leading-snug">
              Do Not Repair the Patch Before You Understand the Path.
            </h2>
            <p className="text-xs sm:text-sm text-brand-muted mt-2 font-semibold uppercase tracking-wider">
              Possible Sources of Damp, Seepage &amp; Leakage
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {possibleSources.map((src) => (
              <div
                key={src.title}
                className="bg-brand-light border border-brand-border/40 rounded-2xl overflow-hidden hover:border-primary/40 transition-colors flex flex-col group"
              >
                <div className="relative aspect-[4/3] w-full bg-neutral-100 border-b border-brand-border/40 overflow-hidden">
                  <Image
                    src={src.image}
                    alt={src.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    unoptimized
                  />
                </div>

                <div className="p-4 sm:p-5 flex flex-col gap-2">
                  <h3 className="text-sm font-bold text-primary font-display leading-snug">
                    {src.title}
                  </h3>
                  <p className="text-xs text-brand-muted leading-relaxed font-light">
                    {src.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. The 3Ds – From Inspection to Action */}
        <section className="bg-primary text-white rounded-3xl p-6 sm:p-10 shadow-premium">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-secondary font-bold tracking-wider uppercase text-xs sm:text-sm">
              Our Methodology
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-white mt-2">
              The 3Ds – From Inspection to Action
            </h2>
            <p className="text-xs sm:text-sm text-white/75 mt-2 font-light">
              Our 3D approach turns inspection findings into clear, actionable next steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {threeDs.map((d) => (
              <div
                key={d.title}
                className="bg-white/10 border border-white/15 rounded-2xl p-6 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <div className="h-11 w-11 rounded-xl bg-secondary text-white flex items-center justify-center">
                    <d.icon className="h-5 w-5" />
                  </div>
                  <span className="text-2xl font-extrabold font-display text-white/25">
                    {d.num}
                  </span>
                </div>
                <h3 className="text-lg font-bold font-display text-white">
                  {d.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-light">
                  {d.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-7 pt-5 border-t border-white/15 text-center">
            <p className="text-xs sm:text-sm font-semibold text-secondary tracking-wide">
              Technology gives us data. Experience helps connect the evidence.
            </p>
          </div>
        </section>

        {/* 6. What You Receive? */}
        <section className="bg-white border border-brand-border/30 rounded-3xl p-6 sm:p-10 shadow-sm">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-secondary font-bold tracking-wider uppercase text-xs sm:text-sm">
              What You Receive?
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-primary mt-2">
              Clarity Before You Spend on Repairs
            </h2>
            <p className="text-xs sm:text-sm text-brand-muted mt-2 font-light">
              Understand what is happening, where the moisture is likely coming from, and what needs to be done next.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {deliverables.map((item) => (
              <div
                key={item.title}
                className="bg-brand-light border border-brand-border/40 rounded-2xl overflow-hidden flex flex-col group"
              >
                <div className="relative aspect-[4/3] w-full bg-neutral-100 border-b border-brand-border/40 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    unoptimized
                  />
                </div>

                <div className="p-5 flex flex-col gap-2">
                  <h3 className="text-sm sm:text-base font-bold text-primary font-display">
                    {item.title}
                  </h3>
                  <p className="text-xs text-brand-muted leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 7. Existing Skyline & Property Coverage */}
        <section className="flex flex-col gap-6">
          <div className="w-full rounded-2xl overflow-hidden shadow-sm border border-brand-border/40 bg-white">
            <Image
              src="/images/moisture_5.png"
              alt="Skyline property coverage diagram"
              width={4516}
              height={1410}
              className="w-full h-auto"
              unoptimized
            />
          </div>

          <div className="bg-white border border-brand-border/30 rounded-2xl p-6 shadow-sm text-left">
            <h3 className="text-base sm:text-lg font-bold text-primary font-display mb-3">
              From:
            </h3>
            <ul className="space-y-2 mb-6">
              {portfolioList.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-brand-text font-light">
                  <Home className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="text-base sm:text-lg font-bold text-primary text-center pt-4 border-t border-brand-border/30">
              We have inspected it all.......
            </div>
          </div>
        </section>

        {/* 8. Why Classic Solution? */}
        <section className="bg-white border border-brand-border/30 rounded-3xl p-6 sm:p-10 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 bg-primary text-white rounded-2xl p-7 text-center flex flex-col items-center justify-center gap-2">
              <span className="text-4xl sm:text-5xl font-extrabold font-display text-secondary">
                2,000+
              </span>
              <h2 className="text-lg sm:text-xl font-bold font-display text-white">
                Why Classic Solution?
              </h2>
              <p className="text-xs sm:text-sm text-white/75 font-light leading-relaxed">
                Experience shaped by thousands of real property inspections.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {whyClassicFeatures.map((feat) => (
                <div
                  key={feat.title}
                  className="bg-brand-light border border-brand-border/40 rounded-2xl p-5 flex flex-col gap-2.5"
                >
                  <div className="h-10 w-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                    <feat.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-sm font-bold text-primary font-display">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-brand-muted leading-relaxed font-light">
                    {feat.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Frequently Asked Questions */}
        <section className="bg-white border border-brand-border/30 rounded-3xl p-6 sm:p-10 shadow-sm">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-secondary font-bold tracking-wider uppercase text-xs sm:text-sm">
              Frequently Asked Questions
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-primary mt-2">
              Questions Customers Usually Ask Before Booking
            </h2>
          </div>

          <div className="max-w-3xl mx-auto flex flex-col gap-3">
            {moistureFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className={`border rounded-xl overflow-hidden transition-colors duration-200 ${isOpen
                    ? "border-secondary/60 bg-white shadow-sm"
                    : "border-gray-200 bg-white hover:border-primary/40"
                    }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-primary text-xs sm:text-sm focus:outline-none"
                  >
                    <span className="leading-snug">{faq.question}</span>
                    <span className="shrink-0 text-primary">
                      {isOpen ? (
                        <Minus className="h-4 w-4 text-secondary" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: "easeInOut" }}
                      >
                        <div className="px-5 pb-4 pt-3 border-t border-gray-100 text-xs sm:text-sm text-brand-text leading-relaxed bg-gray-50/50">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* 10. Footer Family Banner Image */}
        <div className="w-full rounded-2xl overflow-hidden shadow-sm border border-brand-border/40 bg-white">
          <Image
            src="/images/moisture_group_270.png"
            alt="Dream to make each home safe and healthy family banner logo"
            width={4153}
            height={1671}
            className="w-full h-auto"
            unoptimized
          />
        </div>

        {/* Back and Action Buttons */}
        <div className="flex flex-wrap justify-between items-center gap-4 border-t border-brand-border/40 pt-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-primary hover:text-secondary uppercase tracking-wider border border-primary/20 hover:border-secondary px-5 py-3 rounded-full bg-white shadow-sm transition-all"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Services
          </Link>
          <Link
            href="/contact"
            className="px-8 py-3.5 bg-secondary hover:bg-secondary-light text-white font-bold rounded-full shadow-md hover:shadow-lg transition-all text-xs uppercase tracking-widest"
          >
            Book Inspection
          </Link>
        </div>
      </div>
    </div>
  );
}
