"use client";

import Image from "next/image";
import PageHero from "@/components/PageHero";
import ComingSoonSection from "@/components/ComingSoonSection";

export default function SolarAuditPage() {
  return (
    <div className="relative w-full bg-white overflow-x-hidden">
      <PageHero
        badge="Coming Soon"
        title="Coming Soon:"
        titleHighlight="Solar Panel Thermal Inspection"
        subtitle="Maximize Solar Performance with Advanced Infrared Thermography — Identify Hidden Defects, Prevent Outages, and Secure High Yields."
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: "Energy Audit", href: "/services/energy-audit" },
          { label: "Solar Panel Thermal Inspection (Coming Soon)" },
        ]}
      />

      <section className="pt-10 sm:pt-14 bg-brand-light px-4 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="w-full relative aspect-[1200/550] sm:aspect-[1200/469] rounded-2xl sm:rounded-3xl overflow-hidden border border-brand-border/40 shadow-premium bg-white">
            <Image
              src="/images/hero-slide-5.png"
              alt="Solar Panel Inspection Services & Efficiency Assessment"
              fill
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover"
              unoptimized
              priority
            />
          </div>
        </div>
      </section>

      <ComingSoonSection serviceName="Solar Panel Thermal Inspection" />
    </div>
  );
}
