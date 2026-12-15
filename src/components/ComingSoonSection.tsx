"use client";

import Link from "next/link";
import { Clock, ArrowLeft, ArrowRight } from "lucide-react";

interface ComingSoonSectionProps {
  serviceName: string;
}

export default function ComingSoonSection({ serviceName }: ComingSoonSectionProps) {
  return (
    <section className="relative overflow-hidden bg-brand-light py-16 sm:py-24 px-4 sm:px-8 lg:px-12 min-h-[420px] flex items-center justify-center">
      {/* Blurred decorative background layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <div className="w-full max-w-5xl grid grid-cols-1 sm:grid-cols-3 gap-6 px-6 blur-md opacity-35">
          <div className="h-56 rounded-3xl bg-primary/20" />
          <div className="h-56 rounded-3xl bg-secondary/20" />
          <div className="h-56 rounded-3xl bg-primary/15" />
        </div>
      </div>

      {/* Prominent Centered Coming Soon Box */}
      <div className="relative z-10 w-full max-w-2xl mx-auto bg-white/90 backdrop-blur-md border border-brand-border/60 rounded-3xl shadow-premium p-8 sm:p-14 text-center flex flex-col items-center gap-5">
        <div className="h-16 w-16 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center">
          <Clock className="h-8 w-8" />
        </div>

        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-700 text-xs font-bold uppercase tracking-widest">
          <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
          Launching Soon
        </span>

        <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-primary leading-tight">
          Coming Soon
        </h2>

        <p className="text-xs sm:text-sm text-brand-muted leading-relaxed max-w-md font-light">
          Our <span className="font-semibold text-primary">{serviceName}</span> page is currently being prepared and will be available soon. Contact our team for immediate inquiries.
        </p>

        <div className="mt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto">
          <Link
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-secondary hover:bg-secondary-light text-white font-bold rounded-full shadow-md transition-all text-xs uppercase tracking-wider"
          >
            <span>Contact Us</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/services"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-primary/20 hover:border-secondary text-primary hover:text-secondary font-bold rounded-full bg-white transition-all text-xs uppercase tracking-wider"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Services</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
