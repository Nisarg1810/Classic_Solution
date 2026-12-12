"use client";

import { useState } from "react";
import Image from "next/image";
import { CheckCircle2, Phone, Lock, AlertCircle } from "lucide-react";

const serviceOptions = [
  "Complete Home / Property Inspection",
  "Moisture / Damp / Leakage / Seepage Inspection",
  "Electrical Inspection of a Home / Property",
  "Construction Finishing Inspection for Developers",
  "Complete Property Care for NRIs / CCCs",
  "Ground Penetrating Radar (GPR) Services",
  "HVAC Inspection",
  "Energy Audit: Solar Panel Inspection",
  "Energy Audit: Electrical Utilities",
];

const propertyTypeOptions = [
  "Home / Apartment / Villa",
  "Residential Complex",
  "Office / Commercial Space",
  "Hotel / Resort",
  "School / Institution",
  "Hospital / Healthcare Facility",
  "Retail Store / Mall",
  "Developer Project",
  "Industrial / Warehouse",
  "Older / Heritage Property",
  "Other",
];

interface FormState {
  fullName: string;
  mobile: string;
  city: string;
  email: string;
  propertyType: string;
  service: string;
}

export default function HomeInquirySection() {
  const [form, setForm] = useState<FormState>({
    fullName: "",
    mobile: "",
    city: "",
    email: "",
    propertyType: "",
    service: "",
  });
  const [error, setError] = useState<string>("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.mobile.trim() || !form.city.trim()) {
      setError("Please fill in your full name, mobile number, and city of property.");
      return;
    }
    if (!/^\+?[0-9\s-]{10,15}$/.test(form.mobile.replace(/\s+/g, ""))) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    setStatus("submitting");
    await new Promise((resolve) => setTimeout(resolve, 900));
    setStatus("success");
    setForm({
      fullName: "",
      mobile: "",
      city: "",
      email: "",
      propertyType: "",
      service: "",
    });
  };

  return (
    <section className="relative overflow-hidden bg-primary py-14 sm:py-20 px-6 sm:px-10 lg:px-16">
      {/* Subtle background image + navy overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/inquiry-bg.jpg"
          alt="Property inspection consultation"
          fill
          className="object-cover object-left opacity-55"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#072146]/90 via-[#072146]/65 to-[#072146]/45" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column */}
        <div className="lg:col-span-6 flex flex-col items-start text-left">
          <span className="inline-block bg-secondary text-white text-[11px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-md mb-5">
            Talk to Our Inspection Team
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold font-display text-white leading-[1.15] mb-4">
            Not Sure What Inspection You Need?
          </h2>

          <p className="text-sm sm:text-base text-white/80 leading-relaxed font-light mb-6 max-w-xl">
            Tell us about the property or the problem you are facing. Our team can help you understand the appropriate inspection.
          </p>

          <ul className="flex flex-col gap-3 mb-8 text-xs sm:text-sm text-white/90">
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>2,000+ inspections across homes, properties and projects</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>Experienced inspection teams across 8+ Indian cities</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>Structured, photo-documented findings with practical next steps</span>
            </li>
          </ul>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
            <a
              href="https://wa.me/917600078862?text=Hi%2C%20I%20would%20like%20to%20inquire%20about%20a%20property%20inspection%20with%20Classic%20Solution."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold rounded-md shadow-md transition-all text-xs tracking-wide"
            >
              <svg className="h-4 w-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.705 1.459h.005c6.56 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              <span>WHATSAPP Our Team</span>
            </a>

            <a
              href="tel:+917600078862"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-secondary hover:bg-secondary-light text-white font-bold rounded-md shadow-md transition-all text-xs tracking-wide"
            >
              <Phone className="h-4 w-4 fill-current shrink-0" />
              <span>CALL US AT : +91 76000 78862</span>
            </a>
          </div>
        </div>

        {/* Right Column: Callback Form Card */}
        <div className="lg:col-span-6">
          <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 text-left">
            <h3 className="text-xl sm:text-2xl font-extrabold font-display text-primary mb-1.5">
              Tell Us About Your Property
            </h3>
            <p className="text-xs text-brand-muted leading-relaxed mb-5">
              Tell us what you need checked. Our team will connect with you to understand the requirement, recommend the appropriate inspection scope and share the next steps.
            </p>

            {status === "success" ? (
              <div className="py-10 text-center flex flex-col items-center gap-3">
                <div className="h-14 w-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h4 className="text-lg font-bold text-primary font-display">
                  Callback Request Received!
                </h4>
                <p className="text-xs text-brand-muted max-w-sm leading-relaxed">
                  Thank you for contacting Classic Solution. Our inspection team will call you back shortly to discuss your property.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-2 px-6 py-2.5 bg-primary text-white text-xs font-bold rounded-lg hover:bg-primary-light transition-colors"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-3.5" noValidate>
                <div>
                  <label className="block text-xs font-bold text-primary mb-1">
                    Your Full Name <span className="text-secondary">*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="e.g. Rahul Sen"
                    className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-brand-border/70 bg-white text-primary placeholder:text-gray-400 focus:outline-none focus:border-secondary"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-bold text-primary mb-1">
                      Mobile <span className="text-secondary">*</span>
                    </label>
                    <input
                      type="tel"
                      name="mobile"
                      value={form.mobile}
                      onChange={handleChange}
                      placeholder="+91 76000 78862"
                      className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-brand-border/70 bg-white text-primary placeholder:text-gray-400 focus:outline-none focus:border-secondary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-primary mb-1">
                      City of Property <span className="text-secondary">*</span>
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      placeholder="e.g. Rajkot / Ahmedabad / Other"
                      className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-brand-border/70 bg-white text-primary placeholder:text-gray-400 focus:outline-none focus:border-secondary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-bold text-primary mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="xyz@gmail.com"
                      className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-brand-border/70 bg-white text-primary placeholder:text-gray-400 focus:outline-none focus:border-secondary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-primary mb-1">
                      Property Type
                    </label>
                    <select
                      name="propertyType"
                      value={form.propertyType}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-brand-border/70 bg-white text-primary focus:outline-none focus:border-secondary"
                    >
                      <option value="">Select Property Type</option>
                      {propertyTypeOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-primary mb-1">
                    Select Our Services
                  </label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-brand-border/70 bg-white text-primary focus:outline-none focus:border-secondary"
                  >
                    <option value="">Select Our Services</option>
                    {serviceOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {error && (
                  <p className="flex items-center gap-1.5 text-xs text-red-600 font-medium">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{error}</span>
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="mt-1 w-full py-3 bg-secondary hover:bg-secondary-light text-white font-bold rounded-lg shadow-md transition-all text-xs sm:text-sm tracking-wide disabled:opacity-60"
                >
                  {status === "submitting" ? "Sending Request..." : "Request a Call Back"}
                </button>

                <p className="flex items-center justify-center gap-1.5 text-[11px] text-brand-muted pt-1">
                  <Lock className="h-3 w-3 text-amber-500 shrink-0" />
                  <span>Your information stays private. No spam. Our team will contact you directly.</span>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
