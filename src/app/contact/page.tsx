import { Metadata } from "next";
import Link from "next/link";
import DotField from "@/components/backgrounds/DotField";

export const metadata: Metadata = {
  title: "Contact Us — Request Quote for Slurry Pumps & Wear Parts",
  description:
    "Get a free quote within 24 hours. Direct contact with our engineering team. Email, WhatsApp, or submit an RFQ form. SinoWear Pump — direct manufacturer.",
};

export default function ContactPage() {
  return (
    <div className="relative py-16 overflow-hidden">
      {/* Subtle interactive dot grid background */}
      <DotField
        dotRadius={1.0}
        dotSpacing={18}
        gradientFrom="rgba(232,92,26,0.12)"
        gradientTo="rgba(26,143,232,0.08)"
        bulgeStrength={40}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs font-mono text-brand-orange uppercase tracking-[0.25em] mb-3">
            Get In Touch
          </p>
          <h1 className="text-4xl sm:text-5xl font-black text-text-primary tracking-tight mb-4">
            Request a{" "}
            <span className="text-gradient-orange">Technical Quote</span>
          </h1>
          <p className="text-sm text-text-secondary max-w-2xl mx-auto leading-relaxed mt-4">
            Our engineering team responds with a full proposal including pricing,
            lead time, material options, and technical specifications — typically within 24 hours.
          </p>
        </div>

        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-xs text-text-muted font-mono">
          <Link href="/" className="hover:text-brand-orange transition-colors">Home</Link>
          <span>/</span>
          <span className="text-text-secondary">Contact</span>
        </nav>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left: Form (col-span-2) */}
          <div className="lg:col-span-2">
            <form action="#" method="POST" className="bg-bg-card border border-border-subtle rounded-xl p-8">
              <h2 className="text-lg font-bold text-text-primary mb-6">RFQ Submission Form</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="block text-[11px] font-medium text-text-secondary mb-1.5 uppercase tracking-wider">Full Name *</label>
                  <input type="text" required placeholder="John Smith" className="w-full px-4 py-3 bg-bg-deep border border-border-subtle rounded-lg text-sm text-text-primary placeholder:text-text-muted focus:border-brand-orange focus:ring-1 focus:ring-brand-orange/30 outline-none transition-colors" />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-text-secondary mb-1.5 uppercase tracking-wider">Company *</label>
                  <input type="text" required placeholder="Mining Corp Ltd." className="w-full px-4 py-3 bg-bg-deep border border-border-subtle rounded-lg text-sm text-text-primary placeholder:text-text-muted focus:border-brand-orange focus:ring-1 focus:ring-brand-orange/30 outline-none transition-colors" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="block text-[11px] font-medium text-text-secondary mb-1.5 uppercase tracking-wider">Email *</label>
                  <input type="email" required placeholder="john@company.com" className="w-full px-4 py-3 bg-bg-deep border border-border-subtle rounded-lg text-sm text-text-primary placeholder:text-text-muted focus:border-brand-orange focus:ring-1 focus:ring-brand-orange/30 outline-none transition-colors" />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-text-secondary mb-1.5 uppercase tracking-wider">Phone / WhatsApp</label>
                  <input type="tel" placeholder="+1 234 567 8900" className="w-full px-4 py-3 bg-bg-deep border border-border-subtle rounded-lg text-sm text-text-primary placeholder:text-text-muted focus:border-brand-orange focus:ring-1 focus:ring-brand-orange/30 outline-none transition-colors" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="block text-[11px] font-medium text-text-secondary mb-1.5 uppercase tracking-wider">Country</label>
                  <input type="text" placeholder="Australia" className="w-full px-4 py-3 bg-bg-deep border border-border-subtle rounded-lg text-sm text-text-primary placeholder:text-text-muted focus:border-brand-orange focus:ring-1 focus:ring-brand-orange/30 outline-none transition-colors" />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-text-secondary mb-1.5 uppercase tracking-wider">Model / Part Code</label>
                  <input type="text" placeholder="e.g. 8/6E-AH, F6147A05, Warman equivalent" className="w-full px-4 py-3 bg-bg-deep border border-border-subtle rounded-lg text-sm text-text-primary placeholder:text-text-muted focus:border-brand-orange focus:ring-1 focus:ring-brand-orange/30 outline-none transition-colors" />
                </div>
              </div>

              <div className="mb-5">
                <label className="block text-[11px] font-medium text-text-secondary mb-1.5 uppercase tracking-wider">Technical Requirements *</label>
                <textarea rows={5} required placeholder={`Include as much detail as possible:\n\n• Flow rate (m³/h or GPM)\n• Head (m or ft)\n• Slurry specific gravity\n• Particle size (max)\n• Temperature\n• Material preference (A05 Chrome / Rubber / etc.)\n• Quantity needed\n• Delivery deadline`} className="w-full px-4 py-3 bg-bg-deep border border-border-subtle rounded-lg text-sm text-text-primary placeholder:text-text-muted focus:border-brand-orange focus:ring-1 focus:ring-brand-orange/30 outline-none transition-colors resize-none" />
              </div>

              {/* File upload hint */}
              <div className="mb-6 p-4 bg-bg-deep/60 border border-dashed border-border-default rounded-lg text-center">
                <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" className="mx-auto text-text-muted mb-2"><path d="M12 16V4m0 8l-4-4m4 4l4-4M4 17v3a2 2 0 002 2h12a2 2 0 002-2v-3"/></svg>
                <p className="text-xs text-text-muted">Drop drawings, datasheets, or part lists here (PDF, CAD, STEP)</p>
                <p className="text-[10px] text-text-muted/60 mt-1">Max 20MB per file</p>
              </div>

              <button type="submit" className="w-full bg-brand-orange hover:bg-brand-orange-hover text-white py-4 rounded-lg font-bold text-sm transition-all duration-200 shadow-[0_0_20px_rgba(232,92,26,0.25)] hover:shadow-[0_0_30px_rgba(232,92,26,0.35)] flex items-center justify-center gap-2">
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                Submit Technical Inquiry
              </button>

              <p className="mt-4 text-[10px] text-text-muted text-center">
                ✓ Response within 24 hours &nbsp;·&nbsp; ✓ Free consultation &nbsp;·&nbsp; ✓ No obligation &nbsp;·&nbsp; ✓ Confidential handling
              </p>
            </form>
          </div>

          {/* Right: Contact info sidebar */}
          <div className="space-y-6">
            {/* Quick contact cards */}
            <div className="bg-bg-card border border-border-subtle rounded-xl p-6">
              <h3 className="text-xs font-bold text-text-primary uppercase tracking-wider mb-4">Direct Contact</h3>
              <div className="space-y-4">
                <a href="mailto:sales@sinowearpump.com" className="flex items-start gap-3 group">
                  <div className="w-9 h-9 rounded-md bg-brand-orange/10 flex items-center justify-center shrink-0 group-hover:bg-brand-orange/15 transition-colors">
                    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#e85c1a" strokeWidth="2"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-text-primary group-hover:text-brand-orange transition-colors">Email Us</div>
                    <div className="text-[11px] text-text-muted font-mono mt-0.5">sales@sinowearpump.com</div>
                  </div>
                </a>

                <a href="https://wa.me/8613800138000" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 group">
                  <div className="w-9 h-9 rounded-md bg-green-500/10 flex items-center justify-center shrink-0 group-hover:bg-green-500/15 transition-colors">
                    <svg viewBox="0 0 24 24" fill="#25D366" width="18" height="18"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.552 4.118 1.515 5.853L.057 23.386a.5.5 0 00.606.61l5.675-1.484A11.954 11.954 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.013-1.375l-.36-.213-3.715.972.989-3.617-.234-.371A9.818 9.818 0 1112 21.818z"/></svg>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-text-primary group-hover:text-green-400 transition-colors">WhatsApp</div>
                    <div className="text-[11px] text-text-muted font-mono mt-0.5">+86 138 0013 8000</div>
                    <div className="text-[10px] text-green-400/70 mt-0.5">Online now · Avg response 2hrs</div>
                  </div>
                </a>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-md bg-brand-blue/10 flex items-center justify-center shrink-0">
                    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#1a8fe8" strokeWidth="2"><path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-text-primary">Phone</div>
                    <div className="text-[11px] text-text-muted font-mono mt-0.5">+86 138 0013 8000</div>
                    <div className="text-[10px] text-text-muted mt-0.5">Mon–Fri 8AM–6PM CST</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="bg-bg-card border border-border-subtle rounded-xl p-6">
              <h3 className="text-xs font-bold text-text-primary uppercase tracking-wider mb-4">Factory Location</h3>
              <div className="space-y-3 text-xs text-text-secondary">
                <p>SinoWear Pump Co., Ltd.</p>
                <p>High-Tech Industrial Development Zone<br/>Shijiazhuang City, Hebei Province<br/>P.R. China 050000</p>
                <div className="pt-2">
                  <a href="/factory" className="text-brand-blue hover:underline text-xs">→ Virtual factory tour →</a>
                </div>
              </div>
            </div>

            {/* What happens next */}
            <div className="bg-gradient-to-br from-brand-orange/8 to-transparent border border-brand-orange/15 rounded-xl p-6">
              <h3 className="text-xs font-bold text-text-primary uppercase tracking-wider mb-3">What Happens Next?</h3>
              <ol className="space-y-3 text-[11px] text-text-secondary">
                {["We review your requirements", "Our engineer prepares a proposal (within 24hr)", "You receive pricing + lead time + specs", "You confirm order or request modifications", "Production starts — we ship on schedule"].map((step, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-brand-orange/15 text-brand-orange text-[10px] font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
