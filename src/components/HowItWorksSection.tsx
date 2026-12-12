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
      <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none" aria-hidden="true">
        <rect x="10" y="6" width="22" height="30" rx="3" stroke="#072146" strokeWidth="2.4" fill="#fff" />
        <path d="M15 20l6-5 6 5v7h-12v-7z" stroke="#D91B38" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M15 31h10" stroke="#072146" strokeWidth="2.2" strokeLinecap="round" />
        <path
          d="M34 19c-3.3 0-6 2.6-6 5.8 0 4.2 6 10.2 6 10.2s6-6 6-10.2c0-3.2-2.7-5.8-6-5.8z"
          fill="#D91B38"
        />
        <circle cx="34" cy="24.8" r="2.2" fill="#fff" />
      </svg>
    ),
  },
  {
    num: "02",
    badgeColor: "crimson",
    title: "We Discuss & Finalise the Inspection Scope",
    desc: "Based on your property, requirements and priorities.",
    icon: (
      <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none" aria-hidden="true">
        <rect x="9" y="9" width="22" height="30" rx="3" stroke="#072146" strokeWidth="2.4" fill="#fff" />
        <rect x="15" y="6" width="10" height="5" rx="1.5" fill="#072146" />
        <path d="M14 19l2 2 4-4" stroke="#D91B38" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M22 19h5" stroke="#072146" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M14 27l2 2 4-4" stroke="#D91B38" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M22 27h5" stroke="#072146" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="34" cy="31" r="6.5" fill="#fff" stroke="#072146" strokeWidth="2.2" />
        <circle cx="34" cy="31" r="2.2" fill="#D91B38" />
        <path
          d="M34 22.5v2M34 37.5v2M25.5 31h2M40.5 31h2M28 25l1.4 1.4M38.6 35.6L40 37M40 25l-1.4 1.4M29.4 35.6L28 37"
          stroke="#072146"
          strokeWidth="2"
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
      <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none" aria-hidden="true">
        <path d="M14 20c0-5.5 4.5-10 10-10s10 4.5 10 10" fill="#D91B38" />
        <path d="M12 20h24" stroke="#072146" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="24" cy="26" r="5" stroke="#072146" strokeWidth="2.3" fill="#fff" />
        <path d="M13 40c0-5 4.9-8 11-8s11 3 11 8" stroke="#072146" strokeWidth="2.4" strokeLinecap="round" />
        <rect x="30" y="29" width="9" height="7" rx="1.5" fill="#072146" />
        <circle cx="34.5" cy="32.5" r="1.8" fill="#D91B38" />
      </svg>
    ),
  },
  {
    num: "04",
    badgeColor: "crimson",
    title: "You Receive Documented Findings",
    desc: "Clear observations, photographs and recommended next actions where applicable.",
    icon: (
      <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none" aria-hidden="true">
        <rect x="9" y="7" width="24" height="33" rx="3" stroke="#072146" strokeWidth="2.4" fill="#fff" />
        <path d="M15 17l6-4.5 6 4.5v6.5H15V17z" stroke="#D91B38" strokeWidth="2.2" strokeLinejoin="round" />
        <rect x="14" y="27" width="6" height="5" rx="1" stroke="#072146" strokeWidth="1.8" />
        <rect x="22" y="27" width="6" height="5" rx="1" stroke="#072146" strokeWidth="1.8" />
        <circle cx="34" cy="33" r="7" fill="#D91B38" />
        <path d="M31 33l2 2 4-4" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function HowItWorksSection() {
  return (
    <section className="py-14 sm:py-20 bg-[#f4f7fb] px-6 sm:px-10 lg:px-16 border-t border-brand-border/20">
      <div className="mx-auto max-w-6xl">
        {/* Centered Header */}
        <div className="text-center flex flex-col items-center mb-12">
          <div className="inline-block bg-primary text-white px-4 py-1.5 text-xl sm:text-3xl font-extrabold font-display tracking-tight">
            From Requirement to Findings
          </div>
          <h2 className="inline-block bg-primary text-white px-4 py-1.5 text-lg sm:text-2xl font-extrabold font-display tracking-tight mt-1">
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
              className="relative bg-white rounded-2xl p-6 pt-10 shadow-sm border border-transparent hover:border-primary hover:shadow-md transition-all duration-300 flex flex-col items-center text-center group"
            >
              {/* Top-left Number Badge */}
              <span
                className={`absolute top-4 left-4 h-7 w-8 rounded-md text-xs font-extrabold text-white flex items-center justify-center ${
                  step.badgeColor === "navy" ? "bg-primary" : "bg-secondary"
                }`}
              >
                {step.num}
              </span>

              {/* Icon Backdrop */}
              <div className="h-16 w-16 rounded-full bg-[#eef3f9] flex items-center justify-center mb-5 mt-2">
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
