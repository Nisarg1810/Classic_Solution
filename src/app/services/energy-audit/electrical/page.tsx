"use client";

import Image from "next/image";
import PageHero from "@/components/PageHero";
import ComingSoonSection from "@/components/ComingSoonSection";

export default function ElectricalAuditPage() {
  return (
    <div className="relative w-full bg-white overflow-x-hidden">
      <PageHero
        badge="Coming Soon"
        title="Coming Soon:"
        titleHighlight="Electrical Utilities Inspection"
        subtitle="Scientific load analysis and power quality assessment — identifying waste, reducing bills, and ensuring electrical safety across residential, commercial, and industrial properties."
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: "Energy Audit", href: "/services/energy-audit" },
          { label: "Electrical Utilities (Coming Soon)" },
        ]}
      />

      <section className="pt-10 sm:pt-14 bg-brand-light px-4 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="w-full relative aspect-[1200/550] sm:aspect-[1200/469] rounded-2xl sm:rounded-3xl overflow-hidden border border-brand-border/40 shadow-premium bg-white">
            <Image
              src="/images/hero-slide-6.png"
              alt="Energy Audit Services — Electrical Utilities Inspection"
              fill
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover"
              unoptimized
              priority
            />
          </div>
        </div>
      </section>

      <ComingSoonSection serviceName="Energy Audit: Electrical Utilities Inspection" />
    </div>
  );
}
