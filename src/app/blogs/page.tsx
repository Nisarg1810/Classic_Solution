"use client";

import Link from "next/link";
import { Calendar, User, AlertTriangle, Wrench, CheckCircle2, ExternalLink, ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";

interface DamageItem {
  num: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

const damagesList: DamageItem[] = [
  {
    num: "01",
    title: "Cracks on walls and ceiling",
    paragraphs: [
      "Cracks can occur anywhere in the house — the building's exterior and interior walls, roof, ceiling, etc. Many factors are responsible for cracks, out of which inferior quality building materials and carelessly supervised masonry jobs are the primary ones. While some cracks are minor and can be repaired easily, a few indicate major damage which may lead to the collapse of walls, ceiling, and roofing.",
      "Under-construction Property: In an under-construction house, curing the bricks properly before plastering is essential for the building's longevity. A minimum curing of 7 days is required for the walls before any further construction; if not, cracks develop in walls.",
      "Newly built house: Proper ventilation in a newly built house helps in removing excess heat and moisture. Cracks in walls and ceiling occur if room temperature varies significantly without the excess heat and moisture being able to escape.",
    ],
  },
  {
    num: "02",
    title: "Fan box provision",
    paragraphs: [
      "Many times, there are small cracks in the ceiling fan box provision resulting from inferior quality of construction. Sometimes either no fan box provision is provided or it is improperly placed, leading to the weakening of the RCC ceiling during rework.",
    ],
  },
  {
    num: "03",
    title: "Gap around window frames",
    paragraphs: [
      "Gaps around window frames cause the most common damage inside the house. These gaps allow moisture and insects/termites to enter and lead to water seepage deteriorating the walls. Hence, it is important to fill in these gaps properly to prevent damages.",
    ],
  },
  {
    num: "04",
    title: "Gap around door frame",
    paragraphs: [
      "If gaps around door frames are not filled with proper material, the fixing of the frame with the wall will not be firm and will act as an insect/termite hub, while also leading to moisture and water seepage. Filling them properly is easy, cost-effective, and less time-consuming.",
    ],
  },
  {
    num: "05",
    title: "Hollow flooring",
    paragraphs: [
      "Hollowness can lead to cracks in flooring and looseness from bed mortar. This allows water intrusion through cracks, creating further problems in associated or attached areas along with damp and seepage issues.",
    ],
  },
  {
    num: "06",
    title: "Grout problems",
    paragraphs: [
      "If proper grouting is not provided at the joints, such as between the drain outlet pipe and floor tiles, moisture and seepage will spread through the junction. This leads to unhealthy and unhygienic conditions for residents and can deteriorate the ceiling surface of the storey below over time.",
    ],
  },
  {
    num: "07",
    title: "Electrical wiring problems",
    paragraphs: [
      "Outdated or improper wiring leads to overheating, current loss, and potential fire hazards. Improper dressing of wires also causes overheating, current loss, and inconvenience during repair or maintenance. Excessive dust, high temperatures, electric leakage, and damaged insulation are major safety hazards.",
    ],
  },
  {
    num: "08",
    title: "No proper drainage for the outflow of water",
    paragraphs: [
      "An improper drainage system leads to water stagnation inside and around your house, causing structural damage and a significant rise in pest problems. Look for the following signs of a poor drainage system:",
    ],
    bullets: [
      "Clogged roof / bathroom / kitchen / balcony outlets",
      "Breeding of mosquitoes in puddling water within the premise",
      "Dead grass and fallen leaves choking the adjoining drains",
      "Excessive erosion of garden soil",
    ],
  },
  {
    num: "09",
    title: "Improper ventilation",
    paragraphs: [
      "Poor ventilation causes condensation within the house and the growth of microbes, since excess moisture has no passage to exit. This trapped moisture damages the walls and the basic fabric of the house, reducing property longevity and harming family health over time.",
    ],
  },
  {
    num: "10",
    title: "Other possible damages",
    paragraphs: [
      "Weep holes: Created as escape routes for water, but if not cleaned or properly placed, they allow moisture to enter and damage the walls.",
      "Concealed duct: Placed for proper ventilation, but when left without a trap door, concealed ducts lead to improper ventilation and maintenance issues.",
    ],
  },
];

const maintenanceTips = [
  {
    title: "Crack and damp check",
    desc: "Always keep a check on internal and external cracks and dampness on walls, roofs, ceilings, floor tiles, pillars, and other areas of your house. If you notice any crack, do not delay in calling experts to get it repaired immediately.",
  },
  {
    title: "Proper ventilation",
    desc: "Ensure proper ventilation in your house to eliminate moisture buildup and keep air moving. Ventilation removes excess moisture from living areas, preventing microbial growth and damage to structures and furnishings.",
  },
  {
    title: "Fill gaps around window and door frames",
    desc: "Fill any gaps around window and door frames with proper material so there is no seepage of moisture, water, or insects. Also ensure latches, slides, and panels are in proper condition annually.",
  },
  {
    title: "Check and repair hollowness of flooring",
    desc: "Check for hollow spots in tiles caused by improper installation or bond separation, which can cause cracking, tripping hazards, and major water intrusion or seepage problems. Do not overlook even minute floor cracks.",
  },
  {
    title: "Checking grouts and repair",
    desc: "Over time, grout at tile joints deteriorates, leading to water intrusion and property damage. It is vitally important to repair and re-grout whenever spotted.",
  },
  {
    title: "Maintenance of electrical system",
    desc: "Maintain the electrical system and wiring properly to avoid fire and life-endangering hazards. Replace faulty wires without delay; regular electrical checks prevent high repair expenses.",
  },
  {
    title: "Plumbing and drainage check",
    desc: "Always check the rooftop water tank, pump, internal plumbing pipeline, faucets, kitchen sink, pipes, and valves for leakage or blockage. Annual cleaning and inspection of plumbing systems is a must.",
    videoUrl: "https://youtu.be/vMSyIxPL9r8",
  },
  {
    title: "Trap door for concealed ducts",
    desc: "Ensure concealed ducts have proper trap doors to avoid ventilation issues and provide easy access for maintenance.",
  },
];

export default function BlogsPage() {
  return (
    <div className="relative w-full bg-brand-light min-h-screen pb-20">
      <PageHero
        badge="Blog"
        title="Protect Your Home from"
        titleHighlight="Unwanted Damage & Costly Repairs"
        subtitle="There is no place like Home – It is our Heavenly Nest. Houses are prone to damages, but you can avoid untimely repairs if you are watchful."
        breadcrumbs={[{ label: "Blogs" }]}
      />

      <article className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 mt-10 flex flex-col gap-10">
        {/* Meta + Intro */}
        <div className="bg-white border border-brand-border/40 rounded-3xl p-6 sm:p-10 shadow-sm flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-4 text-xs text-brand-muted border-b border-brand-border/40 pb-4">
            <span className="inline-flex items-center gap-1.5 font-semibold text-primary">
              <Calendar className="h-4 w-4 text-secondary" />
              April 2, 2026
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-primary">
              <User className="h-4 w-4 text-secondary" />
              Classic Solution
            </span>
          </div>

          <p className="text-sm sm:text-base text-brand-text leading-relaxed font-medium italic">
            &ldquo;Home is not a place… It is a feeling.&rdquo;
          </p>
          <p className="text-xs sm:text-sm text-brand-text leading-relaxed font-light">
            There is something very comforting about the place we call home — where we and our family weave memories to cherish for life. However, before we turn our house into a home, several things need to be taken care of, since a house is one of the biggest investments we make in our lifetime.
          </p>
          <p className="text-xs sm:text-sm text-brand-muted leading-relaxed font-light">
            Your dream house has to be safe, sound, and secure. Therefore, it becomes crucial to consider the underlying problems that can lead to unwanted damage and costly repairs.
          </p>
        </div>

        {/* Section 1: Damages and Their Causes */}
        <section className="bg-white border border-brand-border/40 rounded-3xl p-6 sm:p-10 shadow-sm flex flex-col gap-6">
          <div className="flex items-center gap-3 border-b border-brand-border/40 pb-4">
            <div className="h-10 w-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold font-display text-primary">
                Damages and Their Causes
              </h2>
              <p className="text-xs sm:text-sm text-brand-muted font-light mt-0.5">
                Here are a few of the unwanted damages that we must check for immediate repair:
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {damagesList.map((item) => (
              <div
                key={item.num}
                className="bg-brand-light border border-brand-border/40 rounded-2xl p-5 sm:p-6 flex flex-col gap-3"
              >
                <div className="flex items-center gap-3">
                  <span className="h-7 w-8 rounded-md bg-primary text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                    {item.num}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold font-display text-primary leading-snug">
                    {item.title}
                  </h3>
                </div>

                <div className="flex flex-col gap-2.5 text-xs sm:text-sm text-brand-text leading-relaxed font-light">
                  {item.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                  {item.bullets && (
                    <ul className="list-disc pl-5 flex flex-col gap-1 text-brand-muted">
                      {item.bullets.map((b, bIdx) => (
                        <li key={bIdx}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 2: Inspect. Repair. Maintain. */}
        <section className="bg-white border border-brand-border/40 rounded-3xl p-6 sm:p-10 shadow-sm flex flex-col gap-6">
          <div className="flex items-center gap-3 border-b border-brand-border/40 pb-4">
            <div className="h-10 w-10 rounded-xl bg-primary text-white flex items-center justify-center shrink-0">
              <Wrench className="h-5 w-5 text-secondary" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold font-display text-primary">
                Inspect. Repair. Maintain.
              </h2>
              <p className="text-xs sm:text-sm text-brand-muted font-light mt-0.5">
                Having noted the possible damages to keep a check on, here is how you can save your property from these problems:
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {maintenanceTips.map((tip) => (
              <div
                key={tip.title}
                className="bg-brand-light border border-brand-border/40 rounded-2xl p-5 flex items-start gap-3"
              >
                <CheckCircle2 className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-sm font-bold text-primary font-display">
                    {tip.title}
                  </h3>
                  <p className="text-xs text-brand-text leading-relaxed font-light">
                    {tip.desc}
                  </p>
                  {tip.videoUrl && (
                    <a
                      href={tip.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1.5 text-xs font-bold text-secondary hover:text-primary transition-colors w-fit"
                    >
                      <span>Watch IR Leakage/Seepage Detection Video</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="bg-primary text-white p-8 sm:p-10 rounded-3xl shadow-premium text-center max-w-3xl w-full mx-auto">
          <h3 className="text-xl sm:text-2xl font-bold font-display text-secondary mb-3">
            Protect Your Property Before Minor Issues Become Costly Repairs
          </h3>
          <p className="text-xs sm:text-sm text-white/75 leading-relaxed font-light mb-6 max-w-xl mx-auto">
            Schedule a systematic, non-destructive property inspection with Classic Solution today.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-secondary hover:bg-secondary-light text-white font-bold rounded-full shadow-md transition-all text-xs uppercase tracking-wider"
          >
            <span>Book Inspection</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </article>
    </div>
  );
}
