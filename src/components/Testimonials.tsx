"use client";

import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { Star, Quote, FileCheck2, X, ExternalLink } from "lucide-react";
import Image from "next/image";

import "swiper/css";
import "swiper/css/pagination";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  location: string;
  date: string;
  rating: number;
  comment: string;
  logoUrl?: string;
  certificateUrl: string;
  certificateType: "image" | "pdf";
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Dr. Vishal P. Bhatt",
    role: "COO, B. T. Savani Kidney Hospital",
    location: "Rajkot",
    date: "Aug 2024",
    rating: 5,
    comment:
      "A detailed visual and Infra Red (IR) examination pinpointed all existing and potential roof leakage sources and moisture spots. Based on the Property Inspection Report, targeted waterproofing plugged the leakage with satisfactory results.",
    logoUrl: "/images/clients/bt-savani-hospital.png",
    certificateUrl: "/images/testimonials/bt-savani-hospital.png",
    certificateType: "image",
  },
  {
    id: 2,
    name: "Praful Popat",
    role: "Consultant (Civil Projects), Shri Khodaldham Trust",
    location: "Kagvad, Rajkot",
    date: "Oct 2023",
    rating: 5,
    comment:
      "For roof leakage at Shri Khodaldham Temple, Kagvad, Classic Solution conducted a detailed visual and IR examination. Their report pinpointed every leakage source, enabling effective waterproofing and satisfactory results.",
    logoUrl: "/images/clients/shree-khodaldham.png",
    certificateUrl: "/images/testimonials/shree-khodaldham-trust.jpg",
    certificateType: "image",
  },
  {
    id: 3,
    name: "Bharatkumar G. Joshi",
    role: "Director, Evercon Developers Pvt. Ltd.",
    location: "Twinstar Project, Rajkot",
    date: "Apr 2024",
    rating: 5,
    comment:
      "At our Twinstar project, Classic Solution's visual and infrared (IR) inspection pinpointed all existing and potential leakage sources. Their detailed analysis guided effective guniting and waterproofing—we are proud to be on their clientele list.",
    logoUrl: "/images/clients/evercon-developers.png",
    certificateUrl: "/images/testimonials/evercon-twinstar.png",
    certificateType: "image",
  },
  {
    id: 4,
    name: "Mihir Maniar",
    role: "Director, Patria Hospitalities Pvt. Ltd.",
    location: "Patria Suites, Airport Road, Rajkot",
    date: "May 2023",
    rating: 5,
    comment:
      "We had a water leakage problem we couldn't trace without breaking walls and floors. Classic Solution's technology-backed inspection and clear reports solved our long-standing issue with minimum breakage at very reasonable rates.",
    certificateUrl: "/images/testimonials/patria-hospitalities.png",
    certificateType: "image",
  },
  {
    id: 5,
    name: "Deep Dhingani",
    role: "Director, Biloree Cast (I) Pvt. Ltd.",
    location: "Rajkot",
    date: "Apr 2024",
    rating: 5,
    comment:
      "The team arrived on time and carried out a thorough thermal inspection of our kitchen and washroom, observing every minute detail. Their report pinpointed the exact leakage sources, minimizing unnecessary damage to our property.",
    certificateUrl: "/images/testimonials/biloree-cast.pdf",
    certificateType: "pdf",
  },
  {
    id: 6,
    name: "Mitesh D. Sorathiya",
    role: "Homeowner, Silver Heights",
    location: "D-2101 & 2201, Rajkot",
    date: "Apr 2024",
    rating: 5,
    comment:
      "Their visual and infrared (IR) examination at our Silver Heights flats pinpointed all leakage sources and moisture spots. Following their detailed report, targeted waterproofing solved the issue completely.",
    certificateUrl: "/images/testimonials/silver-heights.pdf",
    certificateType: "pdf",
  },
  {
    id: 7,
    name: "K.D.P. Multi Speciality Hospital",
    role: "Managed by Shree Patel Seva Samaj",
    location: "Atkot, Jasdan, Rajkot",
    date: "Sep 2026",
    rating: 5,
    comment:
      "Leakage was observed through our hospital roof at Atkot. Classic Solution's detailed visual and infrared (IR) examination and Property Inspection Report pinpointed all existing and potential leakage sources, enabling targeted grouting and waterproofing with satisfactory results.",
    certificateUrl: "/images/testimonials/kdp-hospital.png",
    certificateType: "image",
  },
];

function getInitials(name: string): string {
  return name
    .replace(/^(Dr\.|Mr\.|Mrs\.|Ms\.)\s+/i, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function CertificateModal({
  selectedCert,
  onClose,
}: {
  selectedCert: Testimonial | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!selectedCert) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedCert, onClose]);

  if (!selectedCert) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Certificate of Appreciation from ${selectedCert.name}`}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-brand-border/30 bg-brand-light">
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-bold text-primary font-display truncate">
              {selectedCert.name} — {selectedCert.role}
            </h3>
            <p className="text-xs text-brand-muted truncate">
              {selectedCert.location} ({selectedCert.date})
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={selectedCert.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-brand-border/50 text-primary hover:text-secondary transition-colors"
            >
              <span>Open</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-brand-muted hover:text-primary hover:bg-white transition-colors cursor-pointer"
              aria-label="Close certificate preview"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-neutral-100 p-4 flex items-center justify-center min-h-[60vh]">
          {selectedCert.certificateType === "image" ? (
            <div className="relative w-full flex justify-center">
              <Image
                src={selectedCert.certificateUrl}
                alt={`Certificate of Appreciation from ${selectedCert.name}`}
                width={1200}
                height={1600}
                className="max-h-[75vh] w-auto object-contain rounded-lg shadow-md bg-white"
                unoptimized
              />
            </div>
          ) : (
            <iframe
              src={selectedCert.certificateUrl}
              title={`Certificate of Appreciation from ${selectedCert.name}`}
              className="w-full h-[75vh] rounded-lg border border-brand-border/30 bg-white"
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default function Testimonials({
  showCertificates = true,
}: {
  showCertificates?: boolean;
}) {
  const [selectedCert, setSelectedCert] = useState<Testimonial | null>(null);

  return (
    <>
      <div className="w-full max-w-6xl px-4 sm:px-6 py-6 mx-auto">
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={1}
          autoplay={{ delay: 5500, disableOnInteraction: false, pauseOnMouseEnter: true }}
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 1, spaceBetween: 16 },
            768: { slidesPerView: 2, spaceBetween: 20 },
            1280: { slidesPerView: 3, spaceBetween: 24 },
          }}
          className="w-full pb-14"
        >
          {testimonials.map((test) => (
            <SwiperSlide key={test.id} className="h-auto">
              <div className="flex flex-col justify-between h-full bg-brand-light border border-brand-border/40 p-5 sm:p-7 rounded-3xl shadow-premium relative group transition-all duration-300 hover:shadow-premium-hover">
                <div className="absolute right-4 sm:right-6 top-4 sm:top-6 text-primary/10 pointer-events-none">
                  <Quote className="h-10 w-10 sm:h-14 sm:w-14" />
                </div>

                <div className="flex items-center justify-between gap-2 mb-4 sm:mb-5">
                  <div className="flex gap-1 text-[#FBBF24]">
                    {Array.from({ length: test.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 sm:h-5 sm:w-5 fill-current" />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-secondary bg-secondary/10 px-2.5 py-0.5 rounded-full">
                    {test.date}
                  </span>
                </div>

                <p className="text-brand-text text-xs sm:text-sm leading-relaxed italic mb-5 sm:mb-6 relative z-10">
                  &ldquo;{test.comment}&rdquo;
                </p>

                <div className="border-t border-brand-border/30 pt-4 mt-auto flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    {test.logoUrl ? (
                      <div className="relative h-11 w-11 shrink-0 rounded-full overflow-hidden bg-white border border-brand-border/50 p-1.5 shadow-sm">
                        <Image
                          src={test.logoUrl}
                          alt={test.role}
                          fill
                          className="object-contain p-1"
                          unoptimized
                        />
                      </div>
                    ) : (
                      <div className="h-11 w-11 shrink-0 rounded-full bg-primary text-white font-bold text-sm flex items-center justify-center border-2 border-secondary/50 shadow-sm">
                        {getInitials(test.name)}
                      </div>
                    )}
                    <div className="min-w-0">
                      <h4 className="text-primary font-bold text-sm sm:text-base font-display truncate">
                        {test.name}
                      </h4>
                      <p className="text-[11px] sm:text-xs text-brand-muted leading-snug line-clamp-2">
                        {test.role} • {test.location}
                      </p>
                    </div>
                  </div>

                  {showCertificates && (
                    <button
                      type="button"
                      onClick={() => setSelectedCert(test)}
                      className="inline-flex items-center justify-center gap-1.5 w-full py-2 px-3 rounded-xl bg-white border border-brand-border/50 hover:border-secondary text-primary hover:text-secondary text-xs font-semibold transition-colors shadow-xs cursor-pointer"
                    >
                      <FileCheck2 className="h-3.5 w-3.5 text-secondary" />
                      <span>View Certificate of Appreciation</span>
                    </button>
                  )}
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <CertificateModal
        selectedCert={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </>
  );
}

export function TestimonialsCertificates() {
  const [selectedCert, setSelectedCert] = useState<Testimonial | null>(null);

  return (
    <>
      <div className="w-full max-w-6xl px-4 sm:px-6 py-6 mx-auto">
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={1}
          autoplay={{ delay: 5500, disableOnInteraction: false, pauseOnMouseEnter: true }}
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 1, spaceBetween: 16 },
            768: { slidesPerView: 2, spaceBetween: 20 },
            1280: { slidesPerView: 3, spaceBetween: 24 },
          }}
          className="w-full pb-14"
        >
          {testimonials.map((test) => (
            <SwiperSlide key={test.id} className="h-auto">
              <div className="h-full bg-white border border-brand-border/30 rounded-3xl overflow-hidden shadow-sm hover:shadow-premium transition-all duration-300 flex flex-col justify-between group">
                <button
                  type="button"
                  onClick={() => setSelectedCert(test)}
                  className="relative aspect-[4/3] w-full bg-neutral-50 border-b border-brand-border/20 overflow-hidden cursor-pointer flex items-center justify-center"
                >
                  {test.certificateType === "image" ? (
                    <Image
                      src={test.certificateUrl}
                      alt={`Certificate of Appreciation from ${test.name}`}
                      fill
                      className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.03]"
                      unoptimized
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center gap-2 p-6 text-center">
                      <div className="h-14 w-14 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center">
                        <FileCheck2 className="h-7 w-7" />
                      </div>
                      <span className="text-xs font-bold text-primary">
                        PDF Appreciation Letter
                      </span>
                      <span className="text-[11px] text-brand-muted">
                        Click to preview document
                      </span>
                    </div>
                  )}
                </button>

                <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-semibold text-secondary bg-secondary/10 px-2.5 py-0.5 rounded-full">
                        {test.date}
                      </span>
                      <span className="text-[11px] text-brand-muted truncate">
                        {test.location}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-primary font-display leading-snug">
                      {test.name}
                    </h3>
                    <p className="text-xs text-brand-muted mt-0.5">{test.role}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedCert(test)}
                    className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 px-3 rounded-xl bg-brand-light border border-brand-border/40 hover:border-secondary text-primary hover:text-secondary text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <FileCheck2 className="h-3.5 w-3.5 text-secondary" />
                    <span>View Certificate</span>
                  </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <CertificateModal
        selectedCert={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </>
  );
}
