"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface Step {
  num: string;
  badgeColor: "navy" | "crimson";
  title: string;
  desc: string;
  icon: React.ReactNode;
}

const steps: Step[] = [
  {
    num: "01",
    badgeColor: "navy",
    title: "Tell Us What You Need Checked",
    desc: "Property, location and inspection requirement.",
    icon: (
      <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
        <rect x="14" y="10" width="28" height="38" rx="4" stroke="#072146" strokeWidth="2.4" fill="#fff" />
        {/* Red house inside document */}
        <path d="M20 22l6-4.5 6 4.5v6H20v-6z" fill="#D91B38" />
        <rect x="24.5" y="23.5" width="3" height="4.5" fill="#fff" />
        {/* Checklist lines */}
        <circle cx="21" cy="33" r="1.5" fill="#072146" />
        <path d="M25 33h11" stroke="#072146" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="21" cy="39" r="1.5" fill="#072146" />
        <path d="M25 39h9" stroke="#072146" strokeWidth="2.2" strokeLinecap="round" />
        {/* Red location pin */}
        <path
          d="M44 27c-4.4 0-8 3.5-8 7.8 0 5.6 8 13.5 8 13.5s8-7.9 8-13.5c0-4.3-3.6-7.8-8-7.8z"
          fill="#D91B38"
          stroke="#fff"
          strokeWidth="2"
        />
        <circle cx="44" cy="34.5" r="3" fill="#fff" />
      </svg>
    ),
  },
  {
    num: "02",
    badgeColor: "crimson",
    title: "We Discuss & Finalise the Inspection Scope",
    desc: "Based on your property, requirements and priorities.",
    icon: (
      <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
        <rect x="13" y="12" width="28" height="38" rx="4" stroke="#072146" strokeWidth="2.4" fill="#fff" />
        <rect x="21" y="8" width="12" height="6" rx="2" fill="#fff" stroke="#072146" strokeWidth="2.2" />
        {/* 3 red checkmarks + lines */}
        <path d="M18.5 23l2 2 4-4" stroke="#D91B38" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M27 23h9" stroke="#072146" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M18.5 31l2 2 4-4" stroke="#D91B38" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M27 31h9" stroke="#072146" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M18.5 39l2 2 4-4" stroke="#D91B38" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M27 39h6" stroke="#072146" strokeWidth="2.2" strokeLinecap="round" />
        {/* Gear */}
        <circle cx="43" cy="40" r="8.5" fill="#fff" stroke="#072146" strokeWidth="2.4" />
        <circle cx="43" cy="40" r="3.2" fill="#D91B38" />
        <path
          d="M43 28.5v3M43 48.5v3M31.5 40h3M51.5 40h3M34.9 31.9l2.1 2.1M49 46l2.1 2.1M51.1 31.9L49 34M37 46l-2.1 2.1"
          stroke="#072146"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    num: "03",
    badgeColor: "navy",
    title: "Our Team Inspects",
    desc: "Using professional methodology and relevant tools.",
    icon: (
      <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
        {/* Inspector hard hat */}
        <path d="M17 24c0-5.8 4.7-10.5 10.5-10.5S38 18.2 38 24" fill="#D91B38" />
        <path d="M25 13.5h5v5h-5z" fill="#B3142D" />
        <path d="M15 24h25" stroke="#072146" strokeWidth="2.4" strokeLinecap="round" />
        {/* Face + shoulders */}
        <circle cx="27.5" cy="29.5" r="5.5" stroke="#072146" strokeWidth="2.4" fill="#fff" />
        <path d="M15 49c0-6.2 5.6-10 12.5-10S40 42.8 40 49" stroke="#072146" strokeWidth="2.4" strokeLinecap="round" fill="#fff" />
        <path d="M22 39.5v4M33 39.5v4" stroke="#072146" strokeWidth="2.2" strokeLinecap="round" />
        {/* Thermal camera / handheld device */}
        <rect x="41" y="25" width="13" height="14" rx="2.5" fill="#fff" stroke="#072146" strokeWidth="2.4" />
        <rect x="44" y="28" width="7" height="7" rx="1" stroke="#072146" strokeWidth="1.8" />
        <circle cx="47.5" cy="31.5" r="1.8" fill="#D91B38" />
        <rect x="45.5" y="39" width="4" height="8" rx="1.5" fill="#072146" />
      </svg>
    ),
  },
  {
    num: "04",
    badgeColor: "crimson",
    title: "You Receive Documented Findings",
    desc: "Clear observations, photographs and recommended next actions where applicable.",
    icon: (
      <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
        <rect x="13" y="10" width="30" height="40" rx="4" stroke="#072146" strokeWidth="2.4" fill="#fff" />
        {/* House thumbnail */}
        <rect x="18" y="16" width="9" height="9" rx="1.5" stroke="#072146" strokeWidth="1.8" />
        <path d="M19.5 21l3-2.5 3 2.5v3h-6v-3z" fill="#D91B38" />
        <path d="M30 18h8M30 22h6" stroke="#072146" strokeWidth="2" strokeLinecap="round" />
        {/* Photo thumbnails */}
        <rect x="18" y="28" width="9" height="7" rx="1.2" stroke="#072146" strokeWidth="1.8" />
        <path d="M19.5 33.5l2-2 1.5 1.5 2-2.5 1.5 3h-7z" fill="#072146" />
        <path d="M30 30h8M30 34h6" stroke="#072146" strokeWidth="2" strokeLinecap="round" />
        <rect x="18" y="38" width="9" height="7" rx="1.2" stroke="#072146" strokeWidth="1.8" />
        <path d="M19.5 43.5l2-2 1.5 1.5 2-2.5 1.5 3h-7z" fill="#072146" />
        <path d="M30 40h7M30 44h5" stroke="#072146" strokeWidth="2" strokeLinecap="round" />
        {/* Red checkmark badge */}
        <circle cx="44" cy="43" r="8.5" fill="#D91B38" stroke="#fff" strokeWidth="2" />
        <path d="M40.5 43l2.3 2.3 4.7-4.7" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function HowItWorksSection() {
  return (
    <section className="py-14 sm:py-20 bg-[#f5f6f8] px-6 sm:px-10 lg:px-16 border-t border-brand-border/20">
      <div className="mx-auto max-w-6xl">
        {/* Centered Header */}
        <div className="text-center flex flex-col items-center mb-12">
          <div className="inline-block bg-primary text-white px-4 py-1 text-xl sm:text-3xl font-extrabold font-display tracking-tight">
            From Requirement to Findings
          </div>
          <h2 className="inline-block bg-primary text-white px-4 py-1 text-lg sm:text-2xl font-extrabold font-display tracking-tight mt-1">
            How Classic Solution Works.
          </h2>
          <p className="text-xs sm:text-sm text-brand-muted mt-3 font-normal">
            Clear scope. Professional inspection. Documented findings.
          </p>
        </div>

        {/* 4 Step Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div
              key={step.num}
              className="relative bg-white rounded-2xl px-6 py-8 shadow-sm border border-gray-100 hover:border-primary hover:shadow-md transition-all duration-300 flex flex-col items-center text-center group"
            >
              {/* Top-left Number Badge */}
              <span
                className={`absolute top-5 left-5 h-7 w-7 rounded-md text-xs font-extrabold text-white flex items-center justify-center ${
                  step.badgeColor === "navy" ? "bg-primary" : "bg-secondary"
                }`}
              >
                {step.num}
              </span>

              {/* Icon Backdrop */}
              <div className="h-20 w-20 rounded-full bg-[#eef3f8] flex items-center justify-center mb-5 mt-1">
                {step.icon}
              </div>

              <h3 className="text-sm sm:text-base font-extrabold font-display text-primary group-hover:text-secondary transition-colors leading-snug mb-2">
                {step.title}
              </h3>

              <p className="text-xs text-brand-muted leading-relaxed font-light">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-secondary hover:bg-secondary-light text-white font-bold uppercase tracking-wider text-xs rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
          >
            <span>Tell Us What You Need Checked</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
