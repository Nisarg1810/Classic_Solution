"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Mail, ArrowDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SampleReportModal from "@/components/SampleReportModal";

export default function FloatButtons() {
  const [isVisible, setIsVisible] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    const openModal = () => setIsModalOpen(true);
    window.addEventListener("scroll", toggleVisibility);
    window.addEventListener("open-sample-report-modal", openModal);
    return () => {
      window.removeEventListener("scroll", toggleVisibility);
      window.removeEventListener("open-sample-report-modal", openModal);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* Right side floating buttons */}
      <div className="fixed bottom-3 right-3 sm:bottom-6 sm:right-6 z-50 flex flex-col gap-2.5 sm:gap-4 items-end pointer-events-none">
        {/* Back to Top Button */}
        <AnimatePresence>
          {isVisible && (
            <motion.button
              onClick={scrollToTop}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="pointer-events-auto flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-primary text-white shadow-lg hover:bg-primary-light border border-white/10 transition-colors"
              aria-label="Back to Top"
            >
              <ArrowUp className="h-4 w-4 sm:h-5 sm:w-5" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* WhatsApp Button */}
        <motion.a
          href="https://wa.me/917600078862?text=Hi%2C%20I%20would%20like%20to%20book%20a%20home%20inspection%20with%20Classic%20Solution."
          target="_blank"
          rel="noopener noreferrer"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 260, damping: 20 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="pointer-events-auto flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:shadow-xl transition-shadow"
          aria-label="Chat on WhatsApp"
        >
          <svg className="h-6 w-6 sm:h-8 sm:w-8 fill-current" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.705 1.459h.005c6.56 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </motion.a>

        {/* Action Buttons Row: Sample Inspection Report + Inquire Now */}
        <div className="pointer-events-auto flex items-center justify-end gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center gap-1.5 sm:gap-2 bg-secondary hover:bg-secondary-light text-white font-bold px-3 py-2.5 sm:px-4 sm:py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 border border-white/10 whitespace-nowrap"
            aria-label="Sample Inspection Report"
          >
            <ArrowDown className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
            <span className="text-[11px] sm:text-xs tracking-wide sm:hidden">Sample Report</span>
            <span className="hidden sm:inline text-xs tracking-wide">Sample Inspection Report</span>
          </button>

          <a
            href="/contact"
            className="flex items-center justify-center gap-1.5 sm:gap-2 bg-secondary hover:bg-secondary-light text-white font-bold px-3 py-2.5 sm:px-4 sm:py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 border border-white/10 whitespace-nowrap"
            aria-label="Inquire Now"
          >
            <Mail className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
            <span className="text-[11px] sm:text-xs uppercase tracking-wider">Inquire Now</span>
          </a>
        </div>
      </div>

      <SampleReportModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
