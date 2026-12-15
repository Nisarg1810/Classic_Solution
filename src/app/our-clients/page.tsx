"use client";

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import PageHero from "@/components/PageHero";
import ClientLogos from "@/components/ClientLogos";
import Testimonials from "@/components/Testimonials";

const clientCategories = [
  { title: "Individual Home Buyers", desc: "Buyers purchasing apartments, villas, and independent houses — pre-handover and resale inspections." },
  { title: "Real Estate Developers", desc: "Builders using Classic Solution for third-party quality audits and defect-free possession to reduce customer complaints." },
  { title: "Banking & NBFC Institutions", desc: "Lenders requiring property condition reports for home loan disbursement and risk assessment." },
  { title: "Real Estate Agents", desc: "Channel partners recommending Classic Solution to build trust and facilitate faster, dispute-free property transactions." },
  { title: "NRI Investors", desc: "Non-resident Indians investing remotely in Indian real estate — requiring trustworthy independent eyes on the ground." },
  { title: "Corporate & Commercial", desc: "Offices, retail spaces, warehouses, and corporate campuses requiring electrical and structural safety audits." },
];

export default function OurClientsPage() {
  return (
    <div className="relative w-full">
      <PageHero
        badge="Clients & Reviews"
        title="Trusted By Thousands"
        titleHighlight="Across India"
        subtitle="From individual homebuyers to India's largest property portals — see who we serve, our strategic alliances, and verified reviews from clients across India."
        breadcrumbs={[{ label: "Clients & Reviews" }]}
      />

      <section className="py-14 sm:py-20 bg-brand-light px-4 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-5xl flex flex-col gap-16">

          {/* Testimonials (Horizontal Carousel) */}
          <div id="reviews" className="scroll-mt-28">
            <div className="text-center max-w-2xl mx-auto mb-6">
              <span className="text-secondary font-bold tracking-wider uppercase text-xs sm:text-sm">Client Reviews</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-primary mt-2">What Our Clients Say</h2>
              <p className="text-brand-muted mt-3 text-xs sm:text-sm leading-relaxed font-light">
                Real feedback from homeowners, builders, and developers who verified property quality through our inspections.
              </p>
            </div>
            <Testimonials />
          </div>

          {/* Client logo marquee */}
          <div className="bg-white rounded-3xl border border-brand-border/30 shadow-sm overflow-hidden">
            <ClientLogos />
          </div>

          {/* Who we serve */}
          <div className="border-t border-brand-border/40 pt-14">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-secondary font-bold tracking-wider uppercase text-xs sm:text-sm">Client Segments</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-primary mt-2">Who We Serve</h2>
              <p className="text-brand-muted mt-3 text-xs sm:text-sm leading-relaxed font-light">
                Our clients span the entire real estate ecosystem — buyers, sellers, lenders, developers, and investors.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {clientCategories.map((cat, idx) => (
                <div key={idx} className="bg-white border border-brand-border/30 p-6 rounded-2xl shadow-sm hover:border-secondary transition-all flex gap-3">
                  <CheckCircle2 className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-bold text-primary font-display mb-1.5">{cat.title}</h3>
                    <p className="text-xs text-brand-muted leading-relaxed font-light">{cat.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="bg-primary text-white p-8 sm:p-12 rounded-3xl shadow-premium text-center max-w-3xl mx-auto">
            <h3 className="text-xl sm:text-2xl font-bold font-display text-secondary mb-3">Ready to Inspect Your Property?</h3>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-light mb-6 max-w-xl mx-auto">
              Join thousands of satisfied clients who made their biggest investment with confidence. Book your inspection today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="px-8 py-3.5 bg-secondary hover:bg-secondary-light text-white font-bold rounded-full shadow-md transition-all text-xs uppercase tracking-wider">
                Book Inspection
              </Link>
              <Link href="/services" className="px-8 py-3.5 border border-white/30 hover:border-white/60 text-white font-bold rounded-full transition-all text-xs uppercase tracking-wider">
                Explore Services
              </Link>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
