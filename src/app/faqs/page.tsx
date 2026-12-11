"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, Search, HelpCircle } from "lucide-react";
import PageHero from "@/components/PageHero";

interface FAQItem {
  question: string;
  paragraphs: string[];
  bullets?: string[];
  closing?: string;
}

interface FAQCategory {
  id: string;
  title: string;
  highlight: string;
  shortLabel: string;
  serviceHref: string;
  items: FAQItem[];
}

const faqCategories: FAQCategory[] = [
  {
    id: "moisture-damp",
    title: "Moisture / Damp / Leakage / Seepage Inspections with Solutions through",
    highlight: "Thermal Imaging Technology",
    shortLabel: "Moisture & Damp",
    serviceHref: "/services/moisture-damp",
    items: [
      {
        question: "Can thermal imaging find a leakage without breaking walls?",
        paragraphs: [
          "Thermal imaging can help identify surface-temperature patterns associated with moisture, but it does not see through walls or directly show the source of every leak. Classic Solution uses it where appropriate together with visual inspection, moisture readings, site history and surrounding conditions.",
        ],
      },
      {
        question: "Do you inspect only the visible damp patch?",
        paragraphs: [
          "No. The visible patch may only be the affected area. Within the agreed scope and available access, the inspection also considers relevant surrounding areas and possible moisture pathways.",
        ],
      },
      {
        question: "Can Classic Solution identify the source in most cases?",
        paragraphs: [
          "Yes, in most cases. Classic Solution uses a structured diagnostic process combining site assessment, moisture readings, thermal imaging where relevant and inspector experience to identify the source or probable moisture pathway. In a small number of concealed, intermittent or access-restricted cases, the source may not be conclusively established during the first visit; additional access or targeted testing may sometimes be needed before the source can be confirmed.",
        ],
      },
      {
        question: "How is this different from calling a plumber or waterproofing contractor?",
        paragraphs: [
          "A plumber or waterproofing contractor is generally engaged to repair a suspected problem. Classic Solution's diagnosis-first approach begins by understanding the symptom, inspecting relevant areas, collecting evidence and assessing the source / pathway before defining the corrective direction.",
        ],
      },
      {
        question: "Does Classic Solution also undertake damp / waterproofing repair work?",
        paragraphs: [
          "Where appropriate and under a separately agreed scope, Classic Solution may arrange corrective / waterproofing work under its supervision. The diagnostic process comes first so that the proposed repair scope is based on inspection findings rather than only on the visible symptom.",
        ],
      },
      {
        question: "Will you need access to the adjoining or upper property?",
        paragraphs: [
          "Sometimes. Moisture can originate from an adjoining bathroom, upper floor, shaft, facade, terrace or another area outside the affected room. Access to those areas can materially improve source identification.",
        ],
      },
    ],
  },
  {
    id: "home-inspection",
    title: "Complete Home /",
    highlight: "Property Inspection",
    shortLabel: "Home Inspection",
    serviceHref: "/services/home-inspection",
    items: [
      {
        question: "What does a professional home inspection cover?",
        paragraphs: [
          "A professional home inspection is a structured, non-invasive examination of the accessible areas, systems and components of the property. Depending on the agreed scope, this may include living areas, bedrooms, bathrooms, kitchen, balconies and utility areas, together with the elements — walls, ceilings, floors, doors, windows, plumbing, electrical systems, fixtures, installations and moisture-related observations.",
          "The inspection also considers relevant aspects such as material condition, installation and finishing, operation and functionality, and general safety.",
        ],
      },
      {
        question: "How long does a home inspection take?",
        paragraphs: [
          "The inspection time depends on the size, type, condition and accessibility of the property, as well as the agreed inspection scope.",
          "For a home of 1000–1500 square feet, a team of 3 members typically takes approximately 4–5 hours to complete the inspection.",
          "A larger property or a home with more areas, installations or observations will naturally require more time. Classic Solution will advise the expected inspection duration when the property details are shared.",
        ],
      },
      {
        question: "Do I need to be present during the inspection?",
        paragraphs: [
          "If access to the property has been arranged, Classic Solution can carry out the inspection on your behalf and document the findings in the inspection report.",
          "If you are present, we request that the inspection team be allowed to work without interruption so that the inspection can be carried out systematically and with full attention to detail.",
          "Once the report is prepared, we encourage you to review it carefully and discuss the findings with our team so that the observations, their significance and the recommended next steps are clearly understood.",
        ],
      },
      {
        question: "What does the inspection report contain?",
        paragraphs: [
          "The report provides a structured, photo-documented record of the conditions observed at the time of inspection. Depending on the property and findings, it may include:",
        ],
        bullets: [
          "area- and component-wise observations;",
          "photographs of relevant findings;",
          "material / component information;",
          "moisture or thermal evidence where applicable;",
          "recommendations or suggested next steps; and",
          "a summary highlighting significant findings.",
        ],
      },
      {
        question: "Does the inspection include damp, seepage and electrical checks?",
        paragraphs: [
          "Yes, relevant damp/moisture and electrical observations form part of the agreed home-inspection scope.",
          "Classic Solution may use moisture meters, thermal imaging and other appropriate tools where relevant. Electrical inspection may include accessible installations, switches, sockets, distribution boards, fittings and functional or safety-related observations within the defined scope.",
          "For a property requiring a deeper source investigation of seepage or a specialist electrical assessment, Classic Solution also offers dedicated Damp / Seepage Diagnostics and Electrical & Safety Inspection services.",
        ],
      },
      {
        question: "Does a home pass or fail an inspection?",
        paragraphs: [
          "No.",
          "A professional home inspection is not a pass/fail test. Its purpose is to describe the physical condition observed during the inspection and identify components or conditions that may require attention, rectification, monitoring or further specialist review.",
          "This is especially important for resale buyers: an inspection finding does not automatically mean that you should or should not buy the property. It gives you better information for your decision.",
        ],
      },
      {
        question: "Is home inspection the same as structural certification, valuation or legal/title due diligence?",
        paragraphs: [
          "No. These are different professional services.",
          "A standard Classic Solution home inspection focuses on the physical condition of accessible areas, systems and components within the agreed scope. It should not be treated as:",
        ],
        bullets: [
          "a structural engineering certification;",
          "a property valuation;",
          "title or legal due diligence;",
          "statutory or building-code certification; or",
          "an exhaustive investigation of concealed components.",
        ],
      },
      {
        question: "NEW HOME - When should I arrange a pre-possession inspection?",
        paragraphs: [
          "Ideally, arrange the inspection when the home is substantially complete and accessible, but before you finally accept possession, so that observations can be documented and raised with the developer/project team.",
          "If the developer has already offered possession or handed over the keys, inspection will still be useful. The important point is to inspect as early as reasonably possible once the property is ready for a meaningful inspection.",
        ],
      },
      {
        question: "NEW HOME - Can Classic Solution reinspect after the developer has rectified the observations?",
        paragraphs: [
          "Yes, where required.",
          "After the agreed observations have been taken up for rectification, Classic Solution can reinspect those items and record their status. This gives the buyer a more structured way to check whether identified observations have been addressed rather than relying only on verbal confirmation.",
        ],
      },
      {
        question: "RESALE - Can Classic Solution inspect an existing property before I complete the purchase?",
        paragraphs: [
          "Yes. In fact, where access is available, inspection before completing the transaction can help you understand the property's present physical condition before it becomes your responsibility.",
          "For an existing home, the inspection may identify issues relating to age, wear, workmanship, moisture, plumbing, electrical installations, doors/windows, fixtures or previous repairs and alterations that warrant attention or further specialist review.",
          "The findings can help you ask better questions, inform your discussions with the seller and plan your next steps.",
        ],
      },
      {
        question: "What should I do if the inspection identifies problems?",
        paragraphs: [
          "Finding problems does not necessarily mean the property is unsuitable. The next step depends on the nature and significance of the observation. It may involve:",
        ],
        bullets: [
          "asking the developer or seller for clarification;",
          "requesting rectification;",
          "obtaining an opinion from an appropriate specialist;",
          "planning future repairs or maintenance; or",
          "keeping a condition under observation.",
        ],
        closing:
          "Classic Solution report is intended to give you clearer information so that you can decide what action is appropriate.",
      },
    ],
  },
  {
    id: "electrical",
    title: "Electrical Inspections of a",
    highlight: "Home / Property",
    shortLabel: "Electrical Inspection",
    serviceHref: "/services/electrical",
    items: [
      {
        question: "What does an Electrical & Safety Inspection cover?",
        paragraphs: [
          "The inspection covers the agreed accessible electrical systems and components relevant to the property and customer requirement. The final scope should be confirmed at booking.",
        ],
      },
      {
        question: "Is this inspection only for homes?",
        paragraphs: [
          "No. Classic Solution can undertake electrical inspection across homes, apartments, villas, offices, commercial properties, hotels, institutions and other property types, subject to scope and access.",
        ],
      },
      {
        question: "Can Classic Solution inspect an older property?",
        paragraphs: [
          "Yes. Older properties can benefit from a structured review because wiring, components and electrical layouts may have aged, been repaired or altered over time.",
        ],
      },
      {
        question: "Should I arrange an inspection before or after renovation?",
        paragraphs: [
          "Both can be useful. A pre-renovation inspection can help establish existing electrical conditions; a post-work inspection can review accessible completed work within the agreed scope.",
        ],
      },
      {
        question: "Does thermal imaging detect every electrical problem?",
        paragraphs: [
          "No. Thermal imaging can help identify abnormal surface-temperature patterns in accessible components, but it does not replace electrical testing, physical inspection or professional judgement.",
        ],
      },
      {
        question: "Will the inspection certify that the property is completely safe?",
        paragraphs: [
          "No inspection can guarantee that a property will remain free from all future electrical faults or accidents. Classic Solution reports the conditions observed within the agreed scope and accessible areas at the time of inspection.",
        ],
      },
      {
        question: "What happens if problems are found?",
        paragraphs: [
          "The report identifies relevant observations and recommended next actions. Depending on the issue, corrective work or further specialist attention by a qualified electrician / electrical contractor may be appropriate.",
        ],
      },
      {
        question: "Can I see a sample report before booking?",
        paragraphs: [
          "Yes. A sample electrical inspection report should be available on this page so customers can understand the structure and level of documentation.",
        ],
      },
    ],
  },
  {
    id: "nri-property-care",
    title: "Complete Property Care",
    highlight: "for NRIs / CCCs",
    shortLabel: "NRI / CCC Care",
    serviceHref: "/services/nri-property-care",
    items: [
      {
        question: "Do I need to be there in-person to get started?",
        paragraphs: [
          "No. The service is designed for property owners who are away. Once you tell us what you need, we can coordinate access with your builder, tenant, family member, society or other authorised contact and keep you updated remotely.",
        ],
      },
      {
        question: "What exactly can Classic Solution help me with?",
        paragraphs: [
          "We start with your situation rather than a fixed package. Depending on what your property needs, we can help with inspections, possession and handover, damp or repair diagnosis, repair verification, vacant-property checks, renovation monitoring and ongoing property care. For needs outside our core expertise, we can help coordinate with appropriate professionals where possible.",
        ],
      },
      {
        question: "Can you also help with legal paperwork, agreements or other property-related needs?",
        paragraphs: [
          "Our core expertise is the physical condition, inspection and on-ground care of property. Where you need legal, documentation or other specialist support, we can help coordinate with appropriate professionals from our network where available.",
        ],
      },
      {
        question: "How much does it cost?",
        paragraphs: [
          "It depends on your property, location and what you need help with. Start with a complimentary initial conversation and assessment; we'll then recommend the appropriate scope and share the cost with you before any paid work begins.",
        ],
      },
      {
        question: "How do I know the visit or work was actually completed?",
        paragraphs: [
          "You receive clear evidence from the property, including photos, observations and reports as relevant to the service. For ongoing work, we can also document progress and verify completed repairs so you don't have to rely only on someone's word.",
        ],
      },
    ],
  },
  {
    id: "stakeholders-interior",
    title: "Home Inspection: Win – Win",
    highlight: "for all the Stake Holders",
    shortLabel: "Stakeholders & Renovation",
    serviceHref: "/services/stakeholder-benefits",
    items: [
      {
        question: "When is the best time to appoint Classic Solution for an interior or renovation project?",
        paragraphs: [
          "Classic Solution can be appointed before work starts, during relevant execution stages, near completion or for rectification verification. The right timing depends on what work is planned, what is currently accessible and what you want inspected.",
        ],
      },
      {
        question: "Can I appoint Classic Solution for only one stage, or does it have to be a multi-stage engagement?",
        paragraphs: [
          "Either. You may appoint Classic Solution for one specific inspection stage or for multiple stages across the project. The scope and number of visits are defined according to the project requirement.",
        ],
      },
      {
        question: "What can be inspected before interior or renovation work begins?",
        paragraphs: [
          "Depending on the property and agreed scope, relevant areas may include walls, ceilings, floors, doors / windows, plumbing, electrical installations, wet areas, damp / moisture conditions, fixtures and existing components. The objective is to establish a clearer baseline before work begins.",
        ],
      },
      {
        question: "Can Classic Solution inspect work while the interior / renovation project is in progress?",
        paragraphs: [
          "Yes. Stage-wise inspection can be planned so that applicable work is reviewed while it remains accessible and before subsequent finishes or installations cover it.",
        ],
      },
      {
        question: "Can Classic Solution inspect completed interior work before project closure?",
        paragraphs: [
          "Yes. Once the work is substantially complete, applicable finishes, fixtures, installations and systems can be reviewed for workmanship, condition, operation and functionality within the agreed scope.",
        ],
      },
      {
        question: "Does the inspection include damp / seepage, plumbing and electrical observations?",
        paragraphs: [
          "Relevant moisture, plumbing and electrical observations can form part of the agreed scope. Where the requirement is primarily a specialist damp / seepage diagnostic or detailed electrical assessment, Classic Solution's dedicated service may be more appropriate.",
        ],
      },
      {
        question: "Can Classic Solution review work against drawings, specifications or an agreed scope?",
        paragraphs: [
          "Where relevant documents are provided and such comparison is specifically included in the agreed inspection scope, they may be referred to during the review. A standard inspection should not be presented as design certification or statutory compliance approval.",
        ],
      },
      {
        question: "Can Classic Solution reinspect after rectification?",
        paragraphs: [
          "Yes, where requested. Applicable observations can be reinspected after rectification and their status documented.",
        ],
      },
      {
        question: "Does Classic Solution replace the interior designer, architect, contractor or site supervisor?",
        paragraphs: [
          "No. Classic Solution provides an additional inspection and documentation layer. Design, specifications, execution, supervision and contractor management remain with the relevant project professionals.",
        ],
      },
      {
        question: "Is this a structural audit or approval of structural alteration?",
        paragraphs: [
          "No. A standard Interior & Renovation Inspection does not replace a structural engineer's assessment, architectural certification, statutory approval or any other specialist professional service where required.",
        ],
      },
    ],
  },
];

export default function FAQsPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [openKey, setOpenKey] = useState<string | null>("moisture-damp-0");

  const totalCount = useMemo(
    () => faqCategories.reduce((sum, cat) => sum + cat.items.length, 0),
    []
  );

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return faqCategories
      .filter((cat) => activeCategory === "all" || cat.id === activeCategory)
      .map((cat) => {
        if (!q) return cat;
        const matchedItems = cat.items.filter(
          (item) =>
            item.question.toLowerCase().includes(q) ||
            item.paragraphs.some((p) => p.toLowerCase().includes(q)) ||
            (item.bullets && item.bullets.some((b) => b.toLowerCase().includes(q))) ||
            (item.closing && item.closing.toLowerCase().includes(q))
        );
        return { ...cat, items: matchedItems };
      })
      .filter((cat) => cat.items.length > 0);
  }, [activeCategory, searchQuery]);

  const toggleItem = (key: string) => {
    setOpenKey((prev) => (prev === key ? null : key));
  };

  return (
    <div className="relative w-full">
      <PageHero
        badge="FAQs"
        title="Frequently Asked"
        titleHighlight="Questions"
        subtitle="Find clear answers on Moisture & Damp Diagnostics, Complete Home Inspections, Electrical Safety Audits, NRI Property Care, and Renovation / Stakeholder Inspections."
        breadcrumbs={[{ label: "FAQs" }]}
      />

      <section className="py-12 sm:py-16 bg-brand-light px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-5xl flex flex-col gap-10">
          {/* Search + Category Filter Bar */}
          <div className="bg-white border border-brand-border/40 rounded-3xl p-5 sm:p-6 shadow-sm flex flex-col gap-5">
            <div className="relative">
              <Search className="h-4 w-4 text-brand-muted absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search questions or keywords (e.g. thermal imaging, report, resale, NRI, wiring)..."
                className="w-full pl-11 pr-4 py-3 text-xs sm:text-sm rounded-xl border border-brand-border/60 bg-brand-light/40 text-primary placeholder:text-brand-muted focus:outline-none focus:border-secondary focus:bg-white transition-colors"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveCategory("all")}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  activeCategory === "all"
                    ? "bg-primary text-white shadow-sm"
                    : "bg-brand-light text-primary hover:bg-primary/10"
                }`}
              >
                All Categories ({totalCount})
              </button>
              {faqCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                    activeCategory === cat.id
                      ? "bg-secondary text-white shadow-sm"
                      : "bg-brand-light text-primary hover:bg-secondary/10"
                  }`}
                >
                  {cat.shortLabel} ({cat.items.length})
                </button>
              ))}
            </div>
          </div>

          {/* Categorized FAQ Accordions */}
          {filteredCategories.length === 0 ? (
            <div className="bg-white border border-brand-border/40 rounded-3xl p-10 text-center flex flex-col items-center gap-3">
              <HelpCircle className="h-10 w-10 text-secondary" />
              <h3 className="text-lg font-bold text-primary font-display">No matching questions found</h3>
              <p className="text-xs sm:text-sm text-brand-muted max-w-md">
                Try clearing your search or selecting another category, or contact our inspection team directly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("all");
                }}
                className="mt-1 px-6 py-2.5 bg-primary text-white text-xs font-bold rounded-full hover:bg-primary-light transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-12">
              {filteredCategories.map((category) => (
                <div key={category.id} id={category.id} className="flex flex-col gap-5 scroll-mt-28">
                  {/* Category Header Banner */}
                  <div className="bg-primary rounded-2xl px-6 py-6 sm:px-8 sm:py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
                    <div>
                      <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-white bg-secondary px-3 py-1 rounded-full mb-3">
                        {category.items.length}{" "}
                        {category.items.length === 1 ? "Question" : "Questions"}
                      </span>
                      <h2 className="text-xl sm:text-2xl font-extrabold font-display text-white leading-snug">
                        {category.title}{" "}
                        <span className="text-secondary">{category.highlight}</span>
                      </h2>
                    </div>
                    <Link
                      href={category.serviceHref}
                      className="shrink-0 self-start sm:self-center px-5 py-2.5 border border-white/25 hover:border-secondary hover:bg-secondary text-white text-xs font-bold rounded-full transition-all uppercase tracking-wider"
                    >
                      View Service
                    </Link>
                  </div>

                  {/* Accordion Items */}
                  <div className="flex flex-col gap-3">
                    {category.items.map((faq, idx) => {
                      const itemKey = `${category.id}-${idx}`;
                      const isOpen = openKey === itemKey;

                      return (
                        <div
                          key={itemKey}
                          className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                            isOpen
                              ? "border-secondary bg-white shadow-md"
                              : "border-brand-border/60 bg-white hover:border-primary/40"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => toggleItem(itemKey)}
                            aria-expanded={isOpen}
                            className="w-full flex items-center justify-between gap-4 p-5 text-left font-bold text-primary text-sm sm:text-base focus:outline-none"
                          >
                            <span className="leading-snug">{faq.question}</span>
                            <span
                              className={`shrink-0 flex items-center justify-center h-8 w-8 rounded-full transition-colors duration-300 ${
                                isOpen
                                  ? "bg-secondary/10 text-secondary"
                                  : "bg-primary/5 text-primary"
                              }`}
                            >
                              {isOpen ? (
                                <Minus className="h-4 w-4" />
                              ) : (
                                <Plus className="h-4 w-4" />
                              )}
                            </span>
                          </button>

                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.25, ease: "easeInOut" }}
                              >
                                <div className="px-5 pb-5 pt-4 border-t border-brand-border/20 text-xs sm:text-sm text-brand-text leading-relaxed flex flex-col gap-3">
                                  {faq.paragraphs.map((p, pIdx) => (
                                    <p key={pIdx}>{p}</p>
                                  ))}
                                  {faq.bullets && (
                                    <ul className="list-disc pl-5 flex flex-col gap-1.5 text-brand-text">
                                      {faq.bullets.map((b, bIdx) => (
                                        <li key={bIdx}>{b}</li>
                                      ))}
                                    </ul>
                                  )}
                                  {faq.closing && <p>{faq.closing}</p>}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Bottom CTA */}
          <div className="bg-primary text-white p-8 sm:p-12 rounded-3xl shadow-premium text-center max-w-3xl w-full mx-auto">
            <h3 className="text-xl sm:text-2xl font-bold font-display text-secondary mb-3">
              Still Have Questions?
            </h3>
            <p className="text-xs sm:text-sm text-white/75 leading-relaxed font-light mb-6 max-w-xl mx-auto">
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
