import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";

function TelephoneIcon({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M4.5 5.5C7.2 3.8 16.8 3.8 19.5 5.5C21 6.4 21.5 8.1 21 9.4C20.7 10.1 19.9 10.5 19.1 10.5H16.8C16 10.5 15.4 9.9 15.4 9.1V8C13.2 7.6 10.8 7.6 8.6 8V9.1C8.6 9.9 8 10.5 7.2 10.5H4.9C4.1 10.5 3.3 10.1 3 9.4C2.5 8.1 3 6.4 4.5 5.5Z" />
      <path d="M7.5 11.5H16.5L19.2 16.6C19.8 17.8 18.9 19.2 17.5 19.2H6.5C5.1 19.2 4.2 17.8 4.8 16.6L7.5 11.5ZM12 13.5C10.9 13.5 10 14.4 10 15.5C10 16.6 10.9 17.5 12 17.5C13.1 17.5 14 16.6 14 15.5C14 14.4 13.1 13.5 12 13.5Z" />
    </svg>
  );
}

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About – Company Details", href: "/about" },
  { label: "About – Company Vision", href: "/about/vision" },
  { label: "Blogs", href: "/blogs" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "RERA Updates", href: "/rera" },
  { label: "Gallery", href: "/gallery" },
  { label: "FAQs", href: "/faqs" },
  { label: "Clients & Reviews", href: "/our-clients" },
  { label: "Contact", href: "/contact" },
];

const services = [
  { label: "Serving the Entire Real Estate Value Chain", href: "/services/serving-the-entire-real-estate-value-chain" },
  { label: "Complete Home / Property Inspection", href: "/services/home-inspection" },
  { label: "Moisture/ Damp / Leakage / Seepage Inspections with Solutions through Thermal Imaging Technology", href: "/services/moisture-damp" },
  { label: "Electrical Inspections of a Home / Property", href: "/services/electrical" },
  { label: "Complete Property Care for NRIs / CCCs", href: "/services/nri-property-care" },
  { label: "Home Inspection: Win – Win for all the Stake Holders", href: "/services/stakeholder-benefits" },
  { label: "Construction Finishing Inspection for Real Estate Developers", href: "/services/construction-finishing" },
  { label: "HVAC Inspection", href: "/services/energy-audit/hvac" },
  { label: "Ground Penetrating Radar (GPR) Services", href: "/services/gpr" },
  { label: "Energy audit: Solar Panel Inspection", href: "/services/energy-audit/solar" },
  { label: "Energy audit: Electrical Utilities", href: "/services/energy-audit/electrical" },
];

const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/14q1eq6T6Sp/",
    icon: (
      <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
        <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.8c4.56-.93 8-4.96 8-9.8z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/macj_abuyerschoice_saurashtra?stkn=MWE5M3Q0M2tqY3hm",
    icon: (
      <svg className="h-5 w-5 fill-none stroke-current stroke-[1.8]" viewBox="0 0 24 24">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/classic-solution-7b5967244?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    icon: (
      <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/channel/UC0FWHSbqTD-cbHEHOGlwI7A",
    icon: (
      <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
        <path d="M21.8 8s-.2-1.4-.8-2c-.8-.8-1.6-.8-2-.9C16.6 5 12 5 12 5s-4.6 0-7 .1c-.4.1-1.2.1-2 .9-.6.6-.8 2-.8 2S2 9.6 2 11.2v1.5c0 1.6.2 3.2.2 3.2s.2 1.4.8 2c.8.8 1.8.8 2.2.9C6.6 19 12 19 12 19s4.6 0 7-.2c.4-.1 1.2-.1 2-.9.6-.6.8-2 .8-2s.2-1.6.2-3.2v-1.5C22 9.6 21.8 8 21.8 8zM10 14.5v-5l5.5 2.5-5.5 2.5z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-neutral-200">

      {/* ── Logo Hero Band ── */}
      <div className="border-b border-neutral-100 py-6 flex flex-col items-center justify-center gap-3 px-6">
        <Link href="/" className="inline-block">
          <div className="relative h-16 w-52 sm:h-20 sm:w-64">
            <Image
              src="/logo.svg"
              alt="Classic Solution Logo"
              fill
              className="object-contain"
              sizes="256px"
              priority
            />
          </div>
        </Link>



        {/* Social Buttons */}
        <div className="flex items-center gap-2">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="h-8 w-8 rounded-full border border-neutral-200 flex items-center justify-center text-[#bbb] hover:text-secondary hover:border-secondary transition-all duration-200"
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>

      {/* ── Main Columns ── */}
      <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-12 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {/* Col 1 – Quick Links */}
          <div>
            <h3 className="text-xs sm:text-sm font-bold text-[#222] tracking-widest uppercase mb-3 pb-1.5 border-b border-neutral-100">
              Quick Links
            </h3>
            <ul className="space-y-1.5">
              {quickLinks.map((l) => (
                <li key={l.label} className="flex items-center gap-1.5">
                  <span className="h-1 w-1 rounded-full bg-secondary shrink-0" />
                  <Link href={l.href} className="text-xs text-[#666] hover:text-secondary transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 2 – Services */}
          <div>
            <h3 className="text-xs sm:text-sm font-bold text-[#222] tracking-widest uppercase mb-3 pb-1.5 border-b border-neutral-100">
              Our Services
            </h3>
            <ul className="space-y-1.5">
              {services.map((l) => (
                <li key={l.label} className="flex items-start gap-1.5">
                  <span className="h-1 w-1 rounded-full bg-secondary shrink-0 mt-1.5" />
                  <Link href={l.href} className="text-xs text-[#666] hover:text-secondary transition-colors leading-normal">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 – Contact */}
          <div>
            <h3 className="text-xs sm:text-sm font-bold text-[#222] tracking-widest uppercase mb-3 pb-1.5 border-b border-neutral-100">
              Corporate Office
            </h3>
            <div className="flex flex-col gap-2.5 text-xs text-[#666]">
              <div className="flex items-start gap-2">
                <div className="h-6 w-6 rounded-md bg-secondary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="h-3 w-3 text-secondary" />
                </div>
                <a
                  href="https://maps.app.goo.gl/Vvgyi85n9BEFxLMd6?g_st=awb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed hover:text-secondary transition-colors"
                >
                  Raj Palace, Hari Nagar,<br />Rajkot, Gujarat 360005, India
                </a>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-6 w-6 rounded-md bg-secondary/10 flex items-center justify-center shrink-0">
                  <Phone className="h-3 w-3 text-secondary" />
                </div>
                <a href="tel:+917600078862" className="hover:text-secondary transition-colors">76000 78862</a>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-6 w-6 rounded-md bg-secondary/10 flex items-center justify-center shrink-0">
                  <TelephoneIcon className="h-3 w-3 text-secondary" />
                </div>
                <a href="tel:+912812990030" className="hover:text-secondary transition-colors">0281 2990030</a>
              </div>
              <div className="flex items-start gap-2">
                <div className="h-6 w-6 rounded-md bg-secondary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Mail className="h-3 w-3 text-secondary" />
                </div>
                <a href="mailto:classicsolution931@gmail.com" className="hover:text-secondary transition-colors break-all sm:break-normal">
                  classicsolution931@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Col 4 – Working Hours */}
          <div>
            <h3 className="text-xs sm:text-sm font-bold text-[#222] tracking-widest uppercase mb-3 pb-1.5 border-b border-neutral-100">
              Working Hours
            </h3>
            <div className="flex flex-col gap-2 text-xs text-[#666]">
              {[
                { day: "Monday – Saturday", time: "9:30 AM – 7:30 PM" },
                { day: "Sunday", time: "Closed" },
              ].map((row) => (
                <div key={row.day} className="flex justify-between items-center">
                  <span className="font-semibold text-[#444] text-xs">{row.day}</span>
                  <span className={row.time === "Closed" ? "text-secondary font-semibold" : ""}>{row.time}</span>
                </div>
              ))}
              <div className="mt-1 pt-2 border-t border-neutral-100">
                <Link
                  href="/contact"
                   className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-secondary hover:bg-secondary/90 transition-colors px-4 py-2 rounded-full"
                >
                  Book Inspection
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div className="border-t border-neutral-100 py-3 px-6">
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#bbb]">
          <p>© {currentYear} Classic Solution. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-secondary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-secondary transition-colors">Terms of Service</a>
            <Link href="/contact" className="hover:text-secondary transition-colors">Contact</Link>
          </div>
        </div>
      </div>

    </footer>
  );
}
