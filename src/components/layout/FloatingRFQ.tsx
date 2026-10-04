"use client";

import { useState, useEffect } from "react";
import { X, MessageCircle } from "lucide-react";
import Link from "next/link";

export function FloatingRFQ() {
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, []);

  useEffect(() => {
    if (modalOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
  }, [modalOpen]);

  return (
    <>
      {/* Fixed buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        {/* WhatsApp */}
        <Link
          href="https://wa.me/8613800138000"
          target="_blank"
          rel="noopener noreferrer"
          className="w-[56px] h-[56px] rounded-full bg-[#25D366] hover:bg-[#20BD5A] flex items-center justify-center shadow-lg shadow-black/30 hover:shadow-xl shadow-[#25D366]/20 hover:scale-110 transition-all duration-200 group"
          aria-label="Contact via WhatsApp"
        >
          <svg viewBox="0 0 24 24" fill="white" width="26" height="26">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.552 4.118 1.515 5.853L.057 23.386a.5.5 0 00.606.61l5.675-1.484A11.954 11.954 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.013-1.375l-.36-.213-3.715.972.989-3.617-.234-.371A9.818 9.818 0 1112 21.818z" />
          </svg>
        </Link>

        {/* RFQ Button */}
        <button
          onClick={() => setModalOpen(true)}
          className="w-auto min-w-[56px] h-[56px] px-5 rounded-full bg-brand-orange hover:bg-brand-orange-hover text-white font-semibold text-sm shadow-lg shadow-black/30 hover:shadow-xl shadow-[rgba(232,92,26,0.25)] hover:scale-105 transition-all duration-200 flex items-center gap-2"
        >
          <MessageCircle size={20} strokeWidth={2.5} />
          <span className="hidden sm:inline">Request Quote</span>
        </button>
      </div>

      {/* RFQ Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={(e) => e.target === e.currentTarget && setModalOpen(false)}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

          {/* Modal content */}
          <div className="relative w-full max-w-lg bg-bg-card border border-border-default rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="flex items-start justify-between p-6 border-b border-border-subtle">
              <div>
                <h2 className="text-lg font-bold text-text-primary">
                  Request for Quote
                </h2>
                <p className="text-xs text-text-muted mt-0.5">
                  Response within 24 hours · Free technical consultation
                </p>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-md text-text-muted hover:text-text-primary hover:bg-bg-elevated/50 transition-colors"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            {/* Form */}
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const btn = e.currentTarget.querySelector(
                  'button[type="submit"]'
                ) as HTMLButtonElement;
                btn.textContent = "Sending...";
                btn.disabled = true;
                await new Promise((r) => setTimeout(r, 1400));
                btn.innerHTML =
                  '<svg class="inline mr-1" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path d="M5 13l4 4L19 7"/></svg> Sent! We\'ll reply in 24hrs';
                btn.className =
                  "w-full bg-green-500 text-white py-3 rounded-lg font-semibold text-sm cursor-not-allowed";
                await new Promise((r) => setTimeout(r, 2500));
                setModalOpen(false);
              }}
              className="p-6 space-y-4"
            >
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-medium text-text-secondary mb-1.5 uppercase tracking-wider">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="John Smith"
                    className="w-full px-3 py-2.5 bg-bg-deep border border-border-subtle rounded-md text-sm text-text-primary placeholder:text-text-muted focus:border-brand-orange focus:ring-1 focus:ring-brand-orange/30 outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-text-secondary mb-1.5 uppercase tracking-wider">
                    Company *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Mining Corp Ltd."
                    className="w-full px-3 py-2.5 bg-bg-deep border border-border-subtle rounded-md text-sm text-text-primary placeholder:text-text-muted focus:border-brand-orange focus:ring-1 focus:ring-brand-orange/30 outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-medium text-text-secondary mb-1.5 uppercase tracking-wider">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="john@company.com"
                    className="w-full px-3 py-2.5 bg-bg-deep border border-border-subtle rounded-md text-sm text-text-primary placeholder:text-text-muted focus:border-brand-orange focus:ring-1 focus:ring-brand-orange/30 outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-text-secondary mb-1.5 uppercase tracking-wider">
                    Country
                  </label>
                  <input
                    type="text"
                    placeholder="Australia"
                    className="w-full px-3 py-2.5 bg-bg-deep border border-border-subtle rounded-md text-sm text-text-primary placeholder:text-text-muted focus:border-brand-orange focus:ring-1 focus:ring-brand-orange/30 outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-text-secondary mb-1.5 uppercase tracking-wider">
                  Model / Part Code
                </label>
                <input
                  type="text"
                  placeholder="e.g. 8/6E-AH, F6147A05, Warman 10/8ST-AH equivalent"
                  className="w-full px-3 py-2.5 bg-bg-deep border border-border-subtle rounded-md text-sm text-text-primary placeholder:text-text-muted focus:border-brand-orange focus:ring-1 focus:ring-brand-orange/30 outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-text-secondary mb-1.5 uppercase tracking-wider">
                  Technical Requirements *
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Include: flow rate (m³/h), head (m), slurry SG, particle size, operating conditions, material preference..."
                  className="w-full px-3 py-2.5 bg-bg-deep border border-border-subtle rounded-md text-sm text-text-primary placeholder:text-text-muted focus:border-brand-orange focus:ring-1 focus:ring-brand-orange/30 outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-brand-orange hover:bg-brand-orange-hover text-white py-3 rounded-lg font-semibold text-sm transition-all duration-200 shadow-[0_0_16px_rgba(232,92,26,0.25)] hover:shadow-[0_0_24px_rgba(232,92,26,0.35)] flex items-center justify-center gap-2"
              >
                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
                Submit Technical Inquiry
              </button>

              <p className="text-[10px] text-text-muted text-center">
                We reply with full technical proposal + pricing within 24 hours.
                All inquiries handled confidentially.
              </p>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
