"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, X } from "lucide-react";

interface UpdateItem {
  label: string;
  date: string;
  image: string;
  title: string;
  href?: string;
  fitContain?: boolean;
}

const categories: UpdateItem[] = [
  {
    label: "Blogs",
    date: "February 12, 2026",
    image: "/images/blogs/image1.jpeg",
    title: "Protect Your Home from Unwanted Damage & Costly Repairs",
    href: "/blogs",
  },
  {
    label: "Case Studies",
    date: "February 9, 2026",
    image: "/images/case-study/cover-banner.png",
    title: "Complex Damp / Seepage Problem - Simple, Long Term, Least Destructive & Low Cost Solution",
    href: "/case-studies",
    fitContain: true,
  },
  {
    label: "News",
    date: "October 23, 2026",
    image: "/images/startup-india-certificate.png",
    title: "Certificate of Recognition - Startup India",
    fitContain: true,
  },
];

export default function LatestUpdates() {
  const [selectedItem, setSelectedItem] = useState<UpdateItem | null>(null);

  return (
    <section className="py-14 sm:py-20 bg-[#f5f5f5] px-4 sm:px-10 lg:px-20 border-t border-neutral-200">
      <div className="mx-auto max-w-5xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 items-stretch gap-x-8 gap-y-12">
          {categories.map((cat) => {
            const cardInner = (
              <>
                {/* Image + Date Badge + Zoom (+) Button */}
                <div className="relative overflow-hidden bg-white">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className={`w-full aspect-[16/10] ${
                      cat.fitContain
                        ? "object-contain p-1"
                        : "object-cover transition-transform duration-500 group-hover:scale-105"
                    }`}
                  />

                  {/* + Button to view image bigger */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setSelectedItem(cat);
                    }}
                    aria-label={`Enlarge ${cat.label} image`}
                    className="absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-primary/85 hover:bg-secondary text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                  </button>

                  {/* Red date badge */}
                  <span className="absolute bottom-0 left-0 bg-secondary text-white text-[11px] font-semibold px-3 py-1 leading-tight">
                    {cat.date}
                  </span>
                </div>

                {/* Title */}
                <div className="p-4 flex-1 min-h-[4.5rem] flex items-start">
                  <p
                    className={`text-[13px] font-semibold text-[#333333] leading-snug ${
                      cat.href ? "group-hover:text-secondary transition-colors" : ""
                    }`}
                  >
                    {cat.title}
                  </p>
                </div>
              </>
            );

            return (
              <div key={cat.label} className="flex flex-col gap-3 h-full">
                {/* Category Label */}
                <h3 className="text-base font-bold text-[#333333] font-display">
                  {cat.label}
                </h3>

                {/* Card */}
                {cat.href ? (
                  <Link
                    href={cat.href}
                    className="flex flex-col flex-1 bg-white border border-neutral-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow group"
                  >
                    {cardInner}
                  </Link>
                ) : (
                  <div className="flex flex-col flex-1 bg-white border border-neutral-200 overflow-hidden shadow-sm">
                    {cardInner}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal for Enlarged Image */}
      {selectedItem && (
        <div
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close enlarged image"
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-primary text-white hover:bg-secondary transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="bg-neutral-50 flex items-center justify-center p-3">
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                className="max-h-[78vh] w-auto max-w-full object-contain"
              />
            </div>
            <div className="p-4 border-t border-neutral-200 bg-white">
              <p className="text-sm font-semibold text-[#333333]">{selectedItem.title}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
