"use client";

import Link from "next/link";
import Image from "next/image";
import { Eye, Zap, Sun, Activity, ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";

const keyServiceAreas = [
  {
    icon: Activity,
    title: "Energy Audit",
    desc: "Identifying energy-saving opportunities, reducing energy consumption, and improving overall energy efficiency.",
    href: "/services/energy-audit",
  },
  {
    icon: Sun,
    title: "Solar Panel Inspection",
    desc: "Inspecting solar PV systems to identify defects, hotspots, damaged modules, performance issues, and potential safety risks, helping maximize system efficiency and lifespan.",
    href: "/services/energy-audit/solar",
  },
  {
    icon: Zap,
    title: "Electrical Utilities Inspection",
    desc: "Assessing electrical infrastructure and utility systems to identify faults, safety hazards, deterioration, and maintenance requirements, ensuring reliable and safe operation.",
    href: "/services/energy-audit/electrical",
  },
];

export default function CompanyVisionPage() {
  return (
    <div className="relative w-full">
      <PageHero
        badge="Company Vision"
        title="Our 2030"
        titleHighlight="Vision"
        subtitle="By 2030, Classic Solution aims to become a trusted and leading provider of comprehensive energy and infrastructure inspection services."
        breadcrumbs={[{ label: "About", href: "/about" }, { label: "Company Vision" }]}
      />

      {/* -- VISION 2030 STATEMENT -- */}
      <section className="py-12 sm:py-20 bg-brand-light px-4 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-5xl flex flex-col gap-10 sm:gap-12">
          <div className="w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-brand-border/40 shadow-premium bg-white">
            <Image
              src="/images/vision-2030-banner.jpg"
              alt="Leading Energy & Infrastructure Inspection by 2030 — Classic Solution Vision"
              width={1600}
              height={900}
              className="w-full h-auto object-cover"
              priority
              unoptimized
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 items-center">
          <div className="flex flex-col gap-5">
            <span className="text-secondary font-bold tracking-wider uppercase text-xs sm:text-sm">
              Company Vision
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display text-primary leading-tight">
              Leading Energy &amp; Infrastructure Inspection by 2030
            </h2>
            <p className="text-sm sm:text-base text-brand-text leading-relaxed font-light">
              By 2030, our company aims to become a trusted and leading provider of comprehensive energy and infrastructure inspection services. Our vision is to help industries, businesses, and organizations improve energy efficiency, electrical safety, asset reliability, and sustainable energy performance through advanced technology and professional expertise.
            </p>
          </div>

          <div className="bg-gradient-to-br from-primary to-primary-dark text-white p-7 sm:p-9 rounded-3xl shadow-premium flex flex-col gap-5">
            <div className="h-12 w-12 rounded-2xl bg-white/10 flex items-center justify-center">
              <Eye className="h-6 w-6 text-secondary" />
            </div>
            <h3 className="text-xl font-bold font-display text-secondary">
              Our 2030 Vision
            </h3>
            <blockquote className="text-white/90 text-base sm:text-lg font-light leading-relaxed italic border-l-4 border-secondary pl-4">
              &ldquo;To build a safer, more energy-efficient, and sustainable future through innovative inspection, auditing, and technology-driven solutions.&rdquo;
            </blockquote>
            <p className="text-white/60 text-xs font-light">— Classic Solution</p>
          </div>
          </div>
        </div>
      </section>

      {/* -- OUR KEY SERVICE AREAS -- */}
      <section className="py-12 sm:py-20 bg-white px-4 sm:px-8 lg:px-12 border-t border-brand-border/20">
        <div className="mx-auto max-w-5xl">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <span className="text-secondary font-bold tracking-wider uppercase text-xs sm:text-sm">
              Key Service Areas
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display text-primary mt-2">
              Our Key Service Areas Include
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {keyServiceAreas.map((area) => (
              <Link
                key={area.title}
                href={area.href}
                className="bg-brand-light border border-brand-border/40 rounded-3xl p-6 sm:p-7 hover:border-secondary/50 hover:shadow-premium transition-all duration-300 flex flex-col gap-4 group"
              >
                <div className="h-12 w-12 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center group-hover:bg-secondary group-hover:text-white transition-colors">
                  <area.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold font-display text-primary group-hover:text-secondary transition-colors">
                  {area.title}
                </h3>
                <p className="text-xs sm:text-sm text-brand-text leading-relaxed font-light flex-1">
                  {area.desc}
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-secondary uppercase tracking-wider mt-auto">
                  <span>Learn More</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* -- CTA -- */}
      <section className="py-12 sm:py-16 bg-primary px-4 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center flex flex-col items-center gap-5">
          <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-white leading-tight">
            Partner With Classic Solution for Safer, Energy-Efficient Assets
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 mt-1">
            <Link
              href="/contact"
              className="px-8 py-3.5 bg-secondary hover:bg-secondary-light text-white font-bold rounded-full shadow-md transition-all text-xs uppercase tracking-wider"
            >
              Contact Us
            </Link>
            <Link
              href="/services"
              className="px-8 py-3.5 border border-white/30 hover:border-white/60 text-white font-bold rounded-full transition-all text-xs uppercase tracking-wider"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
