"use client";

import Link from "next/link";
import PageHero from "@/components/PageHero";
import ClientLogos from "@/components/ClientLogos";
import Testimonials, { TestimonialsCertificates } from "@/components/Testimonials";

export default function OurClientsPage() {
  return (
    <div className="relative w-full">
      <PageHero
        badge="Clients & Reviews"
        title="Trusted By Thousands"
        titleHighlight="Across India"
        subtitle="Read verified reviews from homeowners, investors, and corporate clients across India, and explore the companies that trust Classic Solution."
        breadcrumbs={[{ label: "Clients & Reviews" }]}
      />

      <section className="py-14 sm:py-20 bg-brand-light px-4 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-5xl flex flex-col gap-16">

          {/* 1. Client Reviews (Horizontal Carousel) */}
          <div id="reviews" className="scroll-mt-28">
            <div className="text-center max-w-2xl mx-auto mb-6">
              <span className="text-secondary font-bold tracking-wider uppercase text-xs sm:text-sm">Client Reviews</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-primary mt-2">What Our Clients Say</h2>
              <p className="text-brand-muted mt-3 text-xs sm:text-sm leading-relaxed font-light">
                Real feedback from homeowners, builders, and developers who verified property quality through our inspections.
              </p>
            </div>
            <Testimonials showCertificates={false} />
          </div>

          {/* 2. Client Testimonials (Appreciation Certificates) */}
          <div id="testimonials" className="scroll-mt-28">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="text-secondary font-bold tracking-wider uppercase text-xs sm:text-sm">Testimonials &amp; Recognition</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-primary mt-2">Certificates of Appreciation</h2>
              <p className="text-brand-muted mt-3 text-xs sm:text-sm leading-relaxed font-light">
                Official appreciation letters and testimonials issued by hospitals, trusts, developers, and property owners.
              </p>
            </div>
            <TestimonialsCertificates />
          </div>

          {/* 3. Client logo marquee */}
          <div className="bg-white rounded-3xl border border-brand-border/30 shadow-sm overflow-hidden">
            <ClientLogos />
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
