"use client";

import Link from "next/link";
import PageHero from "@/components/PageHero";
import Accordion from "@/components/Accordion";

export default function FAQsPage() {
  return (
    <div className="relative w-full">
      <PageHero
        badge="FAQs"
        title="Frequently Asked"
        titleHighlight="Questions"
        subtitle="Find answers to common questions about our property inspections, thermal imaging diagnostics, reporting process, and preventive maintenance services."
        breadcrumbs={[{ label: "FAQs" }]}
      />

      <section className="py-14 sm:py-20 bg-brand-light px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-5xl flex flex-col items-center gap-14">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-secondary font-bold tracking-wider uppercase text-xs sm:text-sm">
              Help &amp; Guidance
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-primary mt-2">
              Everything You Need to Know
            </h2>
            <p className="text-brand-muted mt-3 text-xs sm:text-sm leading-relaxed font-light">
              Have a question about how our inspections work or what our reports cover? Browse the answers below or reach out to our team.
            </p>
          </div>

          <Accordion />

          <div className="bg-primary text-white p-8 sm:p-12 rounded-3xl shadow-premium text-center max-w-3xl w-full mx-auto">
            <h3 className="text-xl sm:text-2xl font-bold font-display text-secondary mb-3">
              Still Have Questions?
            </h3>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-light mb-6 max-w-xl mx-auto">
              Our certified inspection engineers are happy to answer any specific questions about your property or facility.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
        </div>
      </section>
    </div>
  );
}
