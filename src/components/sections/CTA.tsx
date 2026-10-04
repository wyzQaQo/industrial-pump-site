"use client";

import Link from "next/link";

export function CTA() {
  return (
    <section
      id="contact"
      className="relative py-24 overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #e85c1a 0%, #c44a10 50%, #a33d0d 100%)",
      }}
    >
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%">
          <pattern id="ctaGrid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 40 M 0 0 L 40 40" stroke="#000" strokeWidth="0.5" fill="none" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#ctaGrid)" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight mb-4">
          Have a part number or drawing?
          <br />
          <span className="text-white/90 text-2xl sm:text-3xl lg:text-4xl font-bold mt-2 block">
            We&apos;ll quote it in 24 hours.
          </span>
        </h2>

        <p className="text-sm sm:text-base text-white/75 max-w-xl mx-auto leading-relaxed mb-10">
          Send us your OEM part code, Warman model number, or technical drawing.
          Our engineering team responds with a full proposal including pricing, lead time, and material options.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2.5 px-8 py-4 bg-white text-brand-orange hover:bg-gray-100 font-black text-sm rounded-lg transition-all duration-200 shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:-translate-y-0.5"
          >
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Submit RFQ Now — Free Quote
          </Link>

          <a
            href="mailto:sales@sinowearpump.com?subject=Inquiry%20from%20Website"
            className="inline-flex items-center gap-2.5 px-8 py-4 border-2 border-white/30 text-white hover:bg-white/10 font-semibold text-sm rounded-lg transition-all duration-200"
          >
            <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Email Directly
          </a>
        </div>

        {/* Trust indicators */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[11px] text-white/60 font-mono">
          <span>✓ Response within 24 hours</span>
          <span>✓ Free technical consultation</span>
          <span>✓ No obligation</span>
          <span>✓ Confidential quotation</span>
        </div>
      </div>
    </section>
  );
}
