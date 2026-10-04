import { Metadata } from "next";
import Link from "next/link";
import { GridMotion } from "@/components/backgrounds/GridMotion";

export const metadata: Metadata = {
  title: "Factory Tour — SinoWear Manufacturing Facility | SinoWear",
  description:
    "Virtual tour of SinoWear's 20,000 m² manufacturing facility: in-house foundry, CNC machining center, metallurgy lab, and quality testing. ISO 9001 certified.",
  keywords: [
    "slurry pump factory tour",
    "China pump manufacturing",
    "slurry pump foundry",
    "CNC machining pump parts",
    "pump quality inspection",
  ],
};

const areas = [
  {
    title: "In-House Foundry",
    icon: "🔥",
    description:
      "Our 5,000 m² foundry casts high-chrome iron (A05, A49), ductile iron, and stainless steel components. Induction furnaces with spectrometer verification on every heat. Sand casting and investment casting capabilities.",
    specs: ["Annual capacity: 8,000 tons", "Max casting weight: 5,000 kg", "Spectrometer: ARL 3460"],
  },
  {
    title: "CNC Machining Center",
    icon: "⚙",
    description:
      "20+ CNC machining centers including 5-axis mills and large-bore lathes. All critical dimensions machined to ISO 286 tolerance grades. In-process CMM verification.",
    specs: ["20+ CNC machines", "5-axis capability", "Max workpiece: 3,000 mm dia."],
  },
  {
    title: "Metallurgy & Materials Lab",
    icon: "🔬",
    description:
      "Full metallurgical testing facility: spectrometer analysis, Rockwell & Brinell hardness testing, ultrasonic wall thickness measurement, impact toughness testing, and microstructure analysis.",
    specs: ["27% Cr verification", "Hardness: 600-700 HBW", "UT thickness: ±0.1mm"],
  },
  {
    title: "Hydraulic Test Bay",
    icon: "💧",
    description:
      "Each pump undergoes hydraulic performance testing per ISO 9906 Grade 1. Computerized data acquisition records flow, head, power, efficiency, and NPSH curves.",
    specs: ["Max flow: 2,000 m³/h", "Max head: 120 m", "Data: ISO 9906 Grade 1"],
  },
  {
    title: "Assembly & Finishing",
    icon: "🔧",
    description:
      "Climate-controlled assembly area with precision torque tools. Each pump undergoes static balancing, run-out verification, and final inspection before crating.",
    specs: ["Clean room assembly", "Torque verification", "Export-grade crating"],
  },
  {
    title: "Quality Management",
    icon: "✓",
    description:
      "ISO 9001:2015 certified quality management system. Full traceability from raw material heat number to finished product serial number. Digital QC records for every pump shipped.",
    specs: ["ISO 9001:2015", "Full traceability", "Digital QC records"],
  },
];

export default function FactoryPage() {
  return (
    <div className="relative py-16 overflow-hidden">
      {/* Industrial grid motion background */}
      <GridMotion
        gridColor="rgba(232,92,26,0.04)"
        gridSize={36}
        speed={0.25}
        distortionAmount={5}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-xs text-text-muted font-mono">
          <Link href="/" className="hover:text-brand-orange transition-colors">Home</Link>
          <span>/</span>
          <Link href="/about" className="hover:text-brand-orange transition-colors">About</Link>
          <span>/</span>
          <span className="text-text-secondary">Factory Tour</span>
        </nav>

        {/* Header */}
        <div className="mb-12 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-orange/25 bg-brand-orange/8 backdrop-blur-sm mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-pulse" />
            <span className="text-xs font-mono text-brand-orange tracking-wider uppercase">
              20,000 m² Facility · Shijiazhuang, China
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-text-primary tracking-tight mb-4">
            Virtual <span className="text-gradient-orange">Factory Tour</span>
          </h1>
          <p className="text-base text-text-secondary leading-relaxed">
            Walk through our manufacturing facility where every SinoWear slurry
            pump is engineered, cast, machined, tested, and shipped. Transparency
            builds trust — we welcome customer audits and inspections at any time.
          </p>
        </div>

        {/* Factory Areas Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {areas.map((area) => (
            <div
              key={area.title}
              className="bg-bg-card border border-border-subtle rounded-xl p-6 hover:border-brand-orange/30 transition-all duration-300"
            >
              <div className="text-3xl mb-4">{area.icon}</div>
              <h3 className="text-lg font-bold text-text-primary mb-3">{area.title}</h3>
              <p className="text-xs text-text-secondary leading-relaxed mb-4">
                {area.description}
              </p>
              <div className="space-y-1.5 pt-4 border-t border-border-subtle">
                {area.specs.map((spec) => (
                  <div key={spec} className="flex items-center gap-2 text-[10px]">
                    <span className="text-brand-orange">▸</span>
                    <span className="text-text-muted font-mono">{spec}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Inspection CTA */}
        <div className="bg-bg-card border border-border-subtle rounded-xl p-8">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div className="md:col-span-2">
              <h2 className="text-lg font-bold text-text-primary mb-2">
                Schedule an In-Person Factory Audit
              </h2>
              <p className="text-xs text-text-muted leading-relaxed">
                We host customer inspections regularly. Our team will arrange
                airport pickup, hotel, and a comprehensive walk-through of every
                production stage — from foundry to final testing.
              </p>
            </div>
            <div className="text-center md:text-right">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-sm rounded-md transition-all duration-200 shadow-[0_0_20px_rgba(232,92,26,0.3)]"
              >
                Request Factory Visit
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
