"use client";

import PageHero from "@/components/PageHero";
import ComingSoonSection from "@/components/ComingSoonSection";

export default function SolarAuditPage() {
  return (
    <div className="relative w-full bg-white overflow-x-hidden">
      <PageHero
        badge="Coming Soon"
        title="Coming Soon:"
        titleHighlight="Energy Audit: Solar Panel Thermal Inspection"
        subtitle="Maximize Solar Performance with Advanced Infrared Thermography — Identify Hidden Defects, Prevent Outages, and Secure High Yields."
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: "Energy Audit", href: "/services/energy-audit" },
          { label: "Solar Panel Thermal Inspection (Coming Soon)" },
        ]}
      />

      <ComingSoonSection serviceName="Energy Audit: Solar Panel Inspection" />
    </div>
  );
}
