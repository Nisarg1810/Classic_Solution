"use client";

import Image from "next/image";

interface ClientLogo {
  name: string;
  src: string;
}

const clientLogos: ClientLogo[] = [
  {
    name: "Vraj Infrastructure Pvt. Ltd.",
    src: "/images/clients/vraj-infrastructure.png",
  },
  {
    name: "Crystal Group",
    src: "/images/clients/crystal-group.png",
  },
  {
    name: "Decora Group",
    src: "/images/clients/decora-group.png",
  },
  {
    name: "Shree Khodaldham Trust",
    src: "/images/clients/shree-khodaldham.png",
  },
  {
    name: "Evercon Developers Pvt. Ltd.",
    src: "/images/clients/evercon-developers.png",
  },
  {
    name: "B. T. Savani Kidney Hospital",
    src: "/images/clients/bt-savani-hospital.png",
  },
  {
    name: "DMart",
    src: "/images/clients/dmart.jpg",
  },
  {
    name: "Apple Altura",
    src: "/images/clients/apple-altura.png",
  },
];

export default function ClientLogos() {
  return (
    <section className="py-14 sm:py-20 bg-white border-t border-brand-border/20">
      <div className="mx-auto max-w-6xl px-4 sm:px-10 lg:px-20">
        {/* Centered Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-secondary font-bold tracking-wider uppercase text-xs sm:text-sm">
            Trusted By
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-primary mt-2">
            Our Esteemed Clients
          </h2>
          <p className="text-brand-muted mt-2 text-xs sm:text-sm font-light">
            Hospitals, developers, trusts, and commercial organizations who rely on our non-invasive diagnostics.
          </p>
        </div>

        {/* Marquee container — overflow-hidden clips the track */}
        <div className="relative w-full overflow-hidden py-4 group">
          {/* Left & right fade masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 z-10 bg-gradient-to-r from-white to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 z-10 bg-gradient-to-l from-white to-transparent"
          />

          {/* Seamless infinite track */}
          <div className="flex w-max items-center animate-marquee-clients group-hover:[animation-play-state:paused]">
            {[0, 1].map((copyIdx) => (
              <div
                key={copyIdx}
                aria-hidden={copyIdx === 1}
                className="flex items-center gap-6 sm:gap-10 pr-6 sm:pr-10 shrink-0"
              >
                {clientLogos.map((logo) => (
                  <div
                    key={`${copyIdx}-${logo.name}`}
                    title={logo.name}
                    className="flex items-center justify-center h-24 sm:h-28 w-44 sm:w-52 px-5 py-4 rounded-2xl bg-brand-light/60 border border-brand-border/30 shadow-sm hover:shadow-md hover:border-secondary/40 transition-all duration-300 shrink-0"
                  >
                    <div className="relative h-full w-full">
                      <Image
                        src={logo.src}
                        alt={logo.name}
                        fill
                        className="object-contain mix-blend-multiply transition-transform duration-300 hover:scale-105"
                        sizes="(max-width: 640px) 176px, 208px"
                        unoptimized
                      />
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee-clients {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-clients {
          animation: marquee-clients 28s linear infinite;
          will-change: transform;
        }
      `}</style>
    </section>
  );
}
