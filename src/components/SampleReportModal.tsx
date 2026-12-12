"use client";

import { useState, useEffect } from "react";
import { X, ArrowRight, CheckCircle2, AlertCircle, Download } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface SampleReportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SampleReportModal({ isOpen, onClose }: SampleReportModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Name is required.");
      return;
    }
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!contactNumber.trim() || !/^\+?[0-9\s-]{10,15}$/.test(contactNumber.replace(/\s+/g, ""))) {
      setError("Please enter a valid contact number.");
      return;
    }

    setError("");
    setStatus("submitting");
    await new Promise((resolve) => setTimeout(resolve, 600));

    // Trigger PDF download in the user's browser
    const link = document.createElement("a");
    link.href = "/reports/PQR_Sample_Report.pdf";
    link.download = "PQR_Sample_Report.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setStatus("success");
    setName("");
    setEmail("");
    setContactNumber("");
  };

  const handleResetAndClose = () => {
    setStatus("idle");
    setError("");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleResetAndClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-[2px] p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-2xl bg-white p-6 sm:p-8 shadow-2xl"
          >
            {/* Top-right Close Button */}
            <button
              type="button"
              onClick={handleResetAndClose}
              aria-label="Close modal"
              className="absolute right-5 top-5 flex h-7 w-7 items-center justify-center rounded border border-secondary/50 text-secondary hover:bg-secondary hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-primary mb-6">
              Enquire Now
            </h2>

            {status === "success" ? (
              <div className="py-8 text-center flex flex-col items-center gap-3">
                <div className="h-14 w-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-bold text-primary font-display">
                  Your Sample Report is Downloading!
                </h3>
                <p className="text-xs sm:text-sm text-brand-muted max-w-md leading-relaxed">
                  Thank you for your enquiry. Your sample inspection report download should start automatically. If it doesn&apos;t, click below.
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href="/reports/PQR_Sample_Report.pdf"
                    download="PQR_Sample_Report.pdf"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-secondary hover:bg-secondary-light text-white text-xs font-bold rounded-lg transition-colors"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download PDF</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="px-6 py-2.5 bg-primary text-white text-xs font-bold rounded-lg hover:bg-primary-light transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
                <div>
                  <label className="block text-sm font-bold text-primary mb-1.5">
                    Name <span className="text-secondary">*</span>
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError("");
                    }}
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-primary focus:border-secondary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-primary mb-1.5">
                    Email <span className="text-secondary">*</span>
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError("");
                    }}
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-primary focus:border-secondary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-primary mb-1.5">
                    Contact Number <span className="text-secondary">*</span>
                  </label>
                  <input
                    type="tel"
                    value={contactNumber}
                    onChange={(e) => {
                      setContactNumber(e.target.value);
                      if (error) setError("");
                    }}
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-primary focus:border-secondary focus:outline-none"
                  />
                </div>

                {error && (
                  <p className="flex items-center gap-1.5 text-xs text-red-600 font-medium">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </p>
                )}

                <div>
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex items-center gap-2 rounded-lg bg-secondary hover:bg-secondary-light px-7 py-3 text-sm font-bold text-white shadow-md transition-all disabled:opacity-60"
                  >
                    <span>{status === "submitting" ? "Submitting..." : "Submit"}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
