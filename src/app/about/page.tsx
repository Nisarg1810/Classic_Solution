"use client";

import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, Building2, Layers, ShieldCheck, ArrowRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import PageHero from "@/components/PageHero";

import "swiper/css";
import "swiper/css/pagination";

const scopeOfServices = [
  "3 Phase inspection of under construction property",
  "Construction Finishing | Pre-delivery Inspections for Builders | Developers",
  "Professional Property Inspection Services – Full Diagnostic 2 phase",
  "Damp | Seepage | Leakage | Moisture Inspections",
  "Electrical & Safety Inspections | Pre- & Post-Interior Design | Pre- & Post-Renovation Inspections",
  "Property Care for NRIs | CCCs",
  "Pre-Purchase Property Inspection",
];

const whyChooseItems = [
  "Detailed Property Inspection Reports",
  "Focus on finding the source of leakage and seepage issues",
  "Detailed identification of visible property defects",
  "Professional and systematic inspection",
  "Plumbing & Water Leakage Inspection",
  "Clear inspection findings and practical recommendations",
];

const propertyConditions = ["New", "Existing", "Old", "Heritage"];

const propertyTypes = [
  "Homes",
  "Offices",
  "Banks",
  "Schools",
  "Warehouses",
  "Shopping Malls",
  "Factories",
  "Residential Projects",
  "Bus Stands",
  "Buildings",
  "Bungalows",
  "Commercial Property",
  "Industrial",
];

const propertyTypeSlides = [
  { name: "Homes, Villas & Apartments", image: "/images/coverage/11.png" },
  { name: "Residential Complexes", image: "/images/coverage/12.png" },
  { name: "Offices & Commercial", image: "/images/coverage/13.png" },
  { name: "Hotels & Resorts", image: "/images/coverage/14.png" },
  { name: "Schools & Institutions", image: "/images/coverage/15.png" },
  { name: "Hospitals & Healthcare Facilities", image: "/images/coverage/16.png" },
  { name: "Retail Stores & Malls", image: "/images/coverage/17.png" },
  { name: "Developer Projects", image: "/images/coverage/18.png" },
  { name: "Older & Heritage Properties", image: "/images/coverage/19.png" },
];

export default function AboutPage() {
  return (
    <div className="relative w-full">
      <PageHero
        badge="Company Details"
        title="About Classic Solution"
        titleHighlight="Home Inspection"
        subtitle="Classic Solution provides professional inspection services first time in Saurashtra and Kutchh to help homeowners, property buyers, builders, architects, interior designers and property owners identify potential issues before they become expensive problems."
        breadcrumbs={[{ label: "About" }, { label: "Company Details" }]}
      />

      {/* -- 1. ABOUT & WHY CHOOSE CLASSIC SOLUTION -- */}
      <section className="py-12 sm:py-20 bg-brand-light px-4 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-5xl mb-10 sm:mb-12">
          <div className="w-full rounded-3xl overflow-hidden shadow-premium border border-brand-border/40 bg-white">
            <Image
              src="/images/about-overview-banner.png"
              alt="Classic Solution — Professional Home & Property Inspection Services"
              width={1600}
              height={900}
              className="w-full h-auto"
              priority
              unoptimized
            />
          </div>
        </div>

        <div className="mx-auto max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 items-start">
          <div className="flex flex-col gap-5">
            <span className="text-secondary font-bold tracking-wider uppercase text-xs sm:text-sm">
              About Us
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display text-primary leading-tight">
              First-of-Its-Kind Inspection Services in Saurashtra &amp; Kutchh
            </h2>
            <p className="text-sm sm:text-base text-brand-text leading-relaxed font-light">
              Classic Solution provides professional inspection services first time in Saurashtra and Kutchh to help homeowners, property buyers, builders, architects, interior designers, and property owners identify potential issues before they become expensive problems.
            </p>
            <div className="bg-white p-5 sm:p-6 rounded-2xl border border-brand-border/40 shadow-sm flex items-start gap-3">
              <ShieldCheck className="h-6 w-6 text-secondary shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-secondary uppercase tracking-widest">
                  Our Commitment
                </p>
                <p className="text-xs sm:text-sm text-primary font-medium mt-1 leading-relaxed">
                  Systematic, unbiased, and photo-documented property diagnostics — helping you take informed decisions with confidence.
                </p>
              </div>
            </div>
          </div>

          {/* Why Choose Classic Solution */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-brand-border/30 shadow-premium flex flex-col gap-5">
            <h3 className="text-lg sm:text-xl font-bold font-display text-primary">
              Why Choose Classic Solution?
            </h3>
            <ul className="flex flex-col gap-3.5">
              {whyChooseItems.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-brand-text font-medium leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* -- 2. SCOPE OF SERVICES -- */}
      <section className="py-12 sm:py-20 bg-white px-4 sm:px-8 lg:px-12 border-t border-brand-border/20">
        <div className="mx-auto max-w-5xl">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-secondary font-bold tracking-wider uppercase text-xs sm:text-sm">
              Scope of Services
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-primary mt-2">
              Full Integration in Real Estate Value Chain
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {scopeOfServices.map((service, idx) => (
              <div
                key={idx}
                className="bg-brand-light border border-brand-border/40 rounded-2xl p-5 flex items-start gap-3.5 hover:border-secondary/50 transition-colors"
              >
                <div className="h-8 w-8 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                  <Layers className="h-4 w-4" />
                </div>
                <p className="text-xs sm:text-sm font-semibold text-primary leading-relaxed mt-0.5">
                  {service}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -- 3. ALL TYPES OF PROPERTIES INSPECTED -- */}
      <section className="py-12 sm:py-20 bg-brand-light px-4 sm:px-8 lg:px-12 border-t border-brand-border/20">
        <div className="mx-auto max-w-5xl flex flex-col gap-10">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-secondary font-bold tracking-wider uppercase text-xs sm:text-sm">
              Property Coverage
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-primary mt-2">
              All Types of Properties Inspected
            </h2>
          </div>

          <div className="bg-white border border-brand-border/40 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-6">
            <div>
              <p className="text-xs font-bold text-secondary uppercase tracking-wider mb-3">
                Property Stages
              </p>
              <div className="flex flex-wrap gap-2.5">
                {propertyConditions.map((cond) => (
                  <span
                    key={cond}
                    className="px-4 py-1.5 rounded-full bg-primary text-white text-xs font-bold tracking-wide"
                  >
                    {cond}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t border-brand-border/40 pt-5">
              <p className="text-xs font-bold text-secondary uppercase tracking-wider mb-3">
                Property Categories
              </p>
              <div className="flex flex-wrap gap-2.5">
                {propertyTypes.map((type) => (
                  <span
                    key={type}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-brand-light border border-brand-border/60 text-xs font-semibold text-primary"
                  >
                    <Building2 className="h-3.5 w-3.5 text-secondary shrink-0" />
                    <span>{type}</span>
                  </span>
                ))}
              </div>

              {/* Small image slider of the 9 property types from the home page */}
              <div className="mt-6">
                <Swiper
                  modules={[Autoplay, Pagination]}
                  spaceBetween={14}
                  slidesPerView={1.3}
                  loop
                  autoplay={{ delay: 2800, disableOnInteraction: false, pauseOnMouseEnter: true }}
                  pagination={{ clickable: true }}
                  breakpoints={{
                    480: { slidesPerView: 2, spaceBetween: 14 },
                    768: { slidesPerView: 3, spaceBetween: 16 },
                    1024: { slidesPerView: 4, spaceBetween: 16 },
                  }}
                  className="w-full !pb-10"
                >
                  {propertyTypeSlides.map((slide) => (
                    <SwiperSlide key={slide.name}>
                      <div className="group rounded-2xl overflow-hidden border border-brand-border/40 bg-brand-light shadow-sm hover:shadow-md transition-all">
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-white">
                          <Image
                            src={slide.image}
                            alt={slide.name}
                            fill
                            sizes="(max-width: 480px) 75vw, (max-width: 768px) 48vw, (max-width: 1024px) 32vw, 24vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            unoptimized
                          />
                        </div>
                        <p className="px-3 py-2.5 text-[11px] sm:text-xs font-bold text-primary text-center truncate">
                          {slide.name}
                        </p>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="bg-primary text-white p-8 sm:p-10 rounded-3xl shadow-premium text-center max-w-3xl w-full mx-auto">
            <h3 className="text-xl sm:text-2xl font-bold font-display text-secondary mb-3">
              Ready to Inspect Your Property?
            </h3>
            <p className="text-xs sm:text-sm text-white/75 leading-relaxed font-light mb-6 max-w-xl mx-auto">
              Connect with our inspection team or explore our 2030 vision for energy and infrastructure inspection services.
            </p>
            <div className="flex flex-col sm:flex-row gap-3.5 justify-center">
              <Link
                href="/contact"
                className="px-7 py-3 bg-secondary hover:bg-secondary-light text-white font-bold rounded-full shadow-md transition-all text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2"
              >
                <span>Book Inspection</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/about/vision"
                className="px-7 py-3 border border-white/30 hover:border-white/60 text-white font-bold rounded-full transition-all text-xs uppercase tracking-wider"
              >
                View Company Vision
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
