import { Metadata } from "next";
import Link from "next/link";
import { WavyGrid } from "@/components/backgrounds/WavyGrid";

export const metadata: Metadata = {
  title: "About SinoWear — Heavy-Duty Slurry Pump Manufacturer | SinoWear",
  description:
    "SinoWear Pump Technology is an ISO 9001 certified manufacturer of heavy-duty slurry pumps and high-chrome wear parts. Serving 63+ countries with Warman-compatible solutions.",
  keywords: [
    "slurry pump manufacturer",
    "China slurry pump factory",
    "SinoWear pump technology",
    "Warman equivalent pump",
    "ISO 9001 pump manufacturer",
  ],
};

const stats = [
  { value: "15+", label: "Years Experience" },
  { value: "63", label: "Countries Served" },
  { value: "280+", label: "Pump Models" },
  { value: "5000+", label: "Satisfied Customers" },
];

const milestones = [
  { year: "2010", event: "SinoWear Pump Technology founded in Shijiazhuang, China — the heart of China's pump manufacturing hub." },
  { year: "2013", event: "ISO 9001:2008 certification obtained. First export shipment to Southeast Asia." },
  { year: "2015", event: "Launched A05 high-chrome iron metallurgy with 27% Cr content, matching international wear standards." },
  { year: "2017", event: "Expanded to 20,000 m² factory with CNC machining center and in-house foundry." },
  { year: "2020", event: "Introduced full Warman-compatible range: AH, HH, GH, SP series with 100% dimensional interchangeability." },
  { year: "2023", event: "Serving 63+ countries. 5,000+ installations. 98.7% on-time delivery rate." },
  { year: "2025", event: "Next-generation ceramic composite liners. Smart pump monitoring pilot program launched." },
];

export default function AboutPage() {
  return (
    <div className="relative py-16 overflow-hidden">
      {/* Organic wave grid background */}
      <WavyGrid
        lineColor="rgba(232,92,26,0.06)"
        xGap={16}
        yGap={40}
        waveAmpX={24}
        waveAmpY={12}
        speed={0.006}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-xs text-text-muted font-mono">
          <Link href="/" className="hover:text-brand-orange transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-text-secondary">About Us</span>
        </nav>

        {/* Header */}
        <div className="mb-12 max-w-3xl">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-text-primary tracking-tight mb-4">
            About <span className="text-gradient-orange">SinoWear</span>
          </h1>
          <p className="text-base text-text-secondary leading-relaxed">
            We are a specialized heavy-duty slurry pump manufacturer based in
            Shijiazhuang, China — the global center of slurry pump engineering.
            Our mission: deliver industrial-grade pumping solutions with
            uncompromising quality and factory-direct economics.
          </p>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {stats.map((s) => (
            <div
              key={s.label}
              className="bg-bg-card border border-border-subtle rounded-xl p-6 text-center"
            >
              <div className="text-2xl sm:text-3xl font-black text-brand-orange tabular-nums">
                {s.value}
              </div>
              <div className="text-[11px] text-text-muted font-mono uppercase tracking-wider mt-1">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Two-column: Story + Certifications */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Story */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-xl font-bold text-text-primary">Our Story</h2>
            <div className="space-y-4 text-sm text-text-secondary leading-relaxed">
              <p>
                SinoWear was founded by a team of metallurgical engineers who
                recognized a gap in the global slurry pump market: high-quality,
                fully interchangeable pumps and parts at prices that made economic
                sense for mine operators worldwide.
              </p>
              <p>
                Our in-house foundry and metallurgy lab give us complete control
                over material quality. Every casting undergoes spectrometer
                verification, ultrasonic wall thickness testing, and Rockwell
                hardness checks before machining.
              </p>
              <p>
                Today, we manufacture the full range of centrifugal slurry pumps
                — horizontal, vertical, and submersible — alongside complete
                wet-end assemblies and individual wear components. Our R&D team
                continuously optimizes hydraulic profiles and material formulations
                for longer service life.
              </p>
              <p className="font-semibold text-text-primary">
                We don&apos;t just sell pumps. We sell uptime.
              </p>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h2 className="text-xl font-bold text-text-primary mb-4">Certifications</h2>
            <div className="space-y-3">
              {[
                { cert: "ISO 9001:2015", desc: "Quality Management Systems" },
                { cert: "ISO 14001", desc: "Environmental Management" },
                { cert: "OHSAS 18001", desc: "Occupational Health & Safety" },
                { cert: "CE Marking", desc: "European Conformity" },
                { cert: "API 610", desc: "Petroleum Industry Standard (select models)" },
              ].map((c) => (
                <div
                  key={c.cert}
                  className="bg-bg-card border border-border-subtle rounded-lg p-4"
                >
                  <div className="text-sm font-bold text-text-primary">{c.cert}</div>
                  <div className="text-[11px] text-text-muted mt-0.5">{c.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-16">
          <h2 className="text-xl font-bold text-text-primary mb-8">Milestones</h2>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border-subtle md:-translate-x-px" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <div
                  key={m.year}
                  className={`relative flex flex-col md:flex-row gap-6 ${
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-0 md:left-1/2 w-8 h-8 -translate-x-4 md:-translate-x-4 bg-brand-orange rounded-full border-4 border-bg-deep flex items-center justify-center z-10">
                    <span className="w-2 h-2 bg-bg-deep rounded-full" />
                  </div>
                  {/* Content */}
                  <div className={`pl-14 md:pl-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                    <span className="text-sm font-black text-brand-orange font-mono">{m.year}</span>
                    <p className="text-xs text-text-secondary mt-1 leading-relaxed">{m.event}</p>
                  </div>
                  {/* Spacer for alternate side */}
                  <div className="hidden md:block md:w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Factory CTA */}
        <div className="bg-gradient-to-r from-brand-orange/10 to-brand-orange/5 border border-brand-orange/20 rounded-xl p-8 text-center">
          <h2 className="text-xl font-bold text-text-primary mb-3">
            See Our Factory
          </h2>
          <p className="text-sm text-text-muted mb-6 max-w-xl mx-auto">
            Take a virtual tour of our 20,000 m² manufacturing facility with CNC
            machining, in-house foundry, and quality testing lab.
          </p>
          <Link
            href="/factory"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-sm rounded-md transition-all duration-200 shadow-[0_0_20px_rgba(232,92,26,0.3)]"
          >
            Virtual Factory Tour →
          </Link>
        </div>
      </div>
    </div>
  );
}
