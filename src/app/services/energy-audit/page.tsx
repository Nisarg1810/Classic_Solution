"use client";

import PageHero from "@/components/PageHero";
import ComingSoonSection from "@/components/ComingSoonSection";

export default function EnergyAuditPage() {
  return (
    <div className="relative w-full bg-white overflow-x-hidden">
      <PageHero
        badge="Coming Soon"
        title="Coming Soon:"
        titleHighlight="Energy Audit & Inspection Services"
        subtitle="An Energy Audit is a systematic inspection, analysis, and evaluation of how energy is used in a building, industry, or facility."
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: "Energy Audit (Coming Soon)" },
        ]}
      />

      <ComingSoonSection serviceName="Energy Audit" />
    </div>
  );
}
