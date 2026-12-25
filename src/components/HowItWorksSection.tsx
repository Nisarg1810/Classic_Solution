"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface Step {
  num: string;
  badgeColor: "navy" | "crimson";
  title: string;
  desc: string;
  image: string;
}

const steps: Step[] = [
  {
    num: "01",
    badgeColor: "navy",
    title: "Tell Us What You Need Checked",
    desc: "Property, location and inspection requirement.",
    image: "/images/how-it-works/step-1.png",
  },
  {
    num: "02",
    badgeColor: "crimson",
    title: "We Discuss & Finalise the Inspection Scope",
    desc: "Based on your property, requirements and priorities.",
    image: "/images/how-it-works/step-2.png",
  },
  {
    num: "03",
    badgeColor: "navy",
    title: "Our Team Inspects",
    desc: "Using professional methodology and relevant tools.",
    image: "/images/how-it-works/step-3.png",
  },
  {
    num: "04",
    badgeColor: "crimson",
    title: "You Receive Documented Findings",
    desc: "Clear observations, photographs and recommended next actions where applicable.",
    image: "/images/how-it-works/step-4.png",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="py-14 sm:py-20 bg-[#f5f6f8] px-6 sm:px-10 lg:px-16 border-t border-brand-border/20">
      <div className="mx-auto max-w-6xl">
        {/* Centered Header */}
        <div className="text-center flex flex-col items-center mb-12">
          <span className="text-secondary text-2xl sm:text-4xl font-extrabold font-display tracking-tight">
            From Requirement to Findings
          </span>
          <h2 className="text-primary text-xl sm:text-3xl font-extrabold font-display tracking-tight mt-1">
            How Classic Solution Works.
          </h2>
          <p className="text-xs sm:text-sm text-brand-text mt-3 font-normal">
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

              {/* Step Circle Image */}
              <div className="relative h-28 w-28 sm:h-32 sm:w-32 mb-4 mt-2">
                <Image
                  src={step.image}
                  alt={step.title}
                  fill
                  className="object-contain"
                  unoptimized
                />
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
