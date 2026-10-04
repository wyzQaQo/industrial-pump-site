import { Metadata } from "next";
import Link from "next/link";
import { ScanLines } from "@/components/backgrounds/ScanLines";

export const metadata: Metadata = {
  title: "Resources — Slurry Pump Catalog, Datasheets & Technical Library | SinoWear",
  description:
    "Download SinoWear slurry pump catalogs, technical datasheets, performance curves, material selection guides, and installation manuals. Free PDF downloads.",
  keywords: [
    "slurry pump catalog PDF",
    "pump datasheet download",
    "slurry pump selection guide",
    "performance curve chart",
    "material selection guide PDF",
  ],
};

const resources = [
  {
    category: "Catalogs",
    icon: (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    items: [
      { name: "AH Series Catalog", desc: "Full AH range with specs and curves", size: "12.4 MB", ext: "PDF" },
      { name: "HH Series Catalog", desc: "High-head pump specifications", size: "8.7 MB", ext: "PDF" },
      { name: "GH Series Catalog", desc: "Gravel pump technical data", size: "9.1 MB", ext: "PDF" },
      { name: "SP Submersible Catalog", desc: "Submersible pump range", size: "6.3 MB", ext: "PDF" },
    ],
  },
  {
    category: "Datasheets",
    icon: (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    items: [
      { name: "8/6E-AH Performance Curve", desc: "H-Q curve at multiple speeds", size: "2.1 MB", ext: "PDF" },
      { name: "Material Comparison Chart", desc: "A05 vs R55 vs A49 properties", size: "1.4 MB", ext: "PDF" },
      { name: "Dimensional Drawings", desc: "AH series outline dimensions", size: "4.8 MB", ext: "PDF" },
      { name: "Part Number Cross-Reference", desc: "SinoWear ↔ Warman mapping", size: "890 KB", ext: "XLSX" },
    ],
  },
  {
    category: "Guides",
    icon: (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    items: [
      { name: "Pump Selection Guide", desc: "Step-by-step sizing methodology", size: "3.2 MB", ext: "PDF" },
      { name: "Installation Manual", desc: "Foundation, alignment & piping", size: "5.6 MB", ext: "PDF" },
      { name: "Maintenance Schedule", desc: "Preventive maintenance checklist", size: "1.1 MB", ext: "PDF" },
      { name: "Wear Parts Replacement Guide", desc: "Impeller & liner change procedure", size: "2.8 MB", ext: "PDF" },
    ],
  },
];

export default function ResourcesPage() {
  return (
    <div className="relative py-16 overflow-hidden">
      {/* Tech scanning lines background */}
      <ScanLines
        lineColor="rgba(26,143,232,0.05)"
        glowColor="rgba(26,143,232,0.10)"
        lineCount={10}
        speed={0.25}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-xs text-text-muted font-mono">
          <Link href="/" className="hover:text-brand-orange transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-text-secondary">Resources</span>
        </nav>

        {/* Header */}
        <div className="mb-12 max-w-3xl">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-text-primary tracking-tight mb-4">
            Technical <span className="text-gradient-orange">Resources</span>
          </h1>
          <p className="text-base text-text-secondary leading-relaxed">
            Download catalogs, datasheets, performance curves, and technical guides
            for SinoWear heavy-duty slurry pumps. All documents are freely available
            for engineers, procurement managers, and maintenance teams.
          </p>
        </div>

        {/* Resource Categories */}
        <div className="space-y-10">
          {resources.map((cat) => (
            <div key={cat.category}>
              <div className="flex items-center gap-3 mb-5">
                <span className="text-brand-orange">{cat.icon}</span>
                <h2 className="text-lg font-bold text-text-primary font-mono uppercase tracking-wider text-sm">
                  {cat.category}
                </h2>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {cat.items.map((item) => (
                  <button
                    key={item.name}
                    className="bg-bg-card border border-border-subtle rounded-xl p-5 text-left hover:border-brand-orange/30 hover:bg-bg-elevated/30 transition-all duration-200 group cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-sm font-semibold text-text-primary group-hover:text-brand-orange transition-colors leading-snug">
                        {item.name}
                      </h3>
                    </div>
                    <p className="text-[11px] text-text-muted leading-relaxed mb-3">
                      {item.desc}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono text-text-muted">
                        {item.ext} · {item.size}
                      </span>
                      <svg
                        width="14"
                        height="14"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="text-brand-orange opacity-60 group-hover:opacity-100 transition-opacity"
                      >
                        <path d="M12 10v6m0 0l-3-3m3 3l3-3M3 17v3a1 1 0 001 1h16a1 1 0 001-1v-3M8 11V7a4 4 0 118 0v4" />
                      </svg>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Need custom docs CTA */}
        <div className="mt-16 bg-gradient-to-r from-brand-orange/10 to-brand-orange/5 border border-brand-orange/20 rounded-xl p-8 text-center">
          <h2 className="text-xl font-bold text-text-primary mb-3">
            Need custom documentation?
          </h2>
          <p className="text-sm text-text-muted mb-6 max-w-xl mx-auto">
            We provide certified material test reports, dimensional inspection
            sheets, and performance test certificates with every order.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-sm rounded-md transition-all duration-200 shadow-[0_0_20px_rgba(232,92,26,0.3)]"
          >
            Request Documentation
          </Link>
        </div>
      </div>
    </div>
  );
}
