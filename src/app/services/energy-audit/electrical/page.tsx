"use client";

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

      <ComingSoonSection serviceName="Energy Audit: Electrical Utilities Inspection" />
    </div>
  );
}
