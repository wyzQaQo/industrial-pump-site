import { Metadata } from "next";
import Link from "next/link";
import DotField from "@/components/backgrounds/DotField";

export const metadata: Metadata = {
  title: "Industries Served — Heavy-Duty Slurry Pump Applications | SinoWear",
  description:
    "SinoWear slurry pumps serve mining, coal washing, dredging, quarrying, power generation, and high-density processing industries worldwide. Engineered for extreme abrasion.",
  keywords: [
    "slurry pump industries",
    "mining slurry pumps",
    "coal washing pumps",
    "dredging pumps",
    "quarry pumps",
    "power plant ash handling",
  ],
};

const industries = [
  {
    title: "Gold & Copper Mining",
    slug: "mining",
    icon: "⛏",
    challenge:
      "Abrasive ore slurries with high solids content (up to 65%) causing rapid wear on pump wet ends.",
    solution:
      "AH series with A05 high-chrome iron liners and oversized bearings for 24/7 operation.",
    models: ["8/6E-AH", "10/8ST-AH", "12/10ST-AH"],
  },
  {
    title: "Coal Washing",
    slug: "coal-washing",
    icon: "🪨",
    challenge:
      "Fine coal particles and magnetite media create highly abrasive, dense slurries.",
    solution:
      "HH series high-head pumps with R55 rubber liners for reduced noise and wear resistance.",
    models: ["6/4E-HH", "8/6E-HH", "10/8ST-HH"],
  },
  {
    title: "Dredging & Desilting",
    slug: "dredging",
    icon: "🚢",
    challenge:
      "Sand, gravel, and silt with unpredictable particle sizes; pumps must handle large solids pass-through.",
    solution:
      "GH series gravel pumps with extra-wide impeller passages and replaceable wear plates.",
    models: ["6/4D-GH", "8/6E-GH", "10/8F-GH"],
  },
  {
    title: "Quarry & Aggregate",
    slug: "quarry",
    icon: "🪵",
    challenge:
      "Crushed stone wash-down water with sharp-edged particles eroding pump casings.",
    solution:
      "AH series with ceramic-reinforced liners and double mechanical seals.",
    models: ["4/3C-AH", "6/4E-AH", "8/6E-AH"],
  },
  {
    title: "Power Generation",
    slug: "power",
    icon: "⚡",
    challenge:
      "Bottom ash and fly ash slurries at elevated temperatures with high pH levels.",
    solution:
      "SP series submersible pumps with high-temperature seals and corrosion-resistant alloys.",
    models: ["SP-40", "SP-65", "SP-100"],
  },
  {
    title: "High-Density Processing",
    slug: "high-density",
    icon: "🔬",
    challenge:
      "Thickened tailings and paste with extreme viscosity requiring positive displacement characteristics.",
    solution:
      "Custom-engineered AH/HH hybrid with progressive cavity feed assist.",
    models: ["Custom Engineered"],
  },
];

export default function IndustriesPage() {
  return (
    <div className="relative py-16 overflow-hidden">
      {/* Interactive dot grid background */}
      <DotField
        dotRadius={1.2}
        dotSpacing={16}
        gradientFrom="rgba(232,92,26,0.18)"
        gradientTo="rgba(26,143,232,0.10)"
        bulgeStrength={55}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-xs text-text-muted font-mono">
          <Link href="/" className="hover:text-brand-orange transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-text-secondary">Industries</span>
        </nav>

        {/* Header */}
        <div className="mb-12 max-w-3xl">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-text-primary tracking-tight mb-4">
            Industries <span className="text-gradient-orange">We Serve</span>
          </h1>
          <p className="text-base text-text-secondary leading-relaxed">
            From mineral processing to power generation, our heavy-duty slurry
            pumps are engineered for the world&apos;s most demanding industrial
            environments. Each industry deployment is backed by application
            engineering and on-site commissioning support.
          </p>
        </div>

        {/* Industry Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((ind) => (
            <div
              key={ind.slug}
              className="bg-bg-card border border-border-subtle rounded-xl p-6 hover:border-brand-orange/30 transition-all duration-300 group"
            >
              <div className="text-3xl mb-4">{ind.icon}</div>
              <h3 className="text-lg font-bold text-text-primary mb-2 group-hover:text-brand-orange transition-colors">
                {ind.title}
              </h3>
              <div className="space-y-3">
                <div>
                  <span className="text-[10px] font-mono text-brand-orange uppercase tracking-wider">
                    Challenge
                  </span>
                  <p className="text-xs text-text-secondary mt-1 leading-relaxed">
                    {ind.challenge}
                  </p>
                </div>
                <div>
                  <span className="text-[10px] font-mono text-brand-blue uppercase tracking-wider">
                    Our Solution
                  </span>
                  <p className="text-xs text-text-secondary mt-1 leading-relaxed">
                    {ind.solution}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-border-subtle">
                  {ind.models.map((m) => (
                    <span
                      key={m}
                      className="px-2 py-0.5 text-[10px] font-mono bg-brand-orange/8 text-brand-orange rounded border border-brand-orange/15"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 bg-gradient-to-r from-brand-orange/10 to-brand-orange/5 border border-brand-orange/20 rounded-xl p-8 text-center">
          <h2 className="text-xl font-bold text-text-primary mb-3">
            Not sure which pump fits your industry?
          </h2>
          <p className="text-sm text-text-muted mb-6 max-w-xl mx-auto">
            Our application engineers will analyze your slurry conditions and
            recommend the optimal pump configuration — free of charge.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-sm rounded-md transition-all duration-200 shadow-[0_0_20px_rgba(232,92,26,0.3)]"
          >
            Request Application Review
          </Link>
        </div>
      </div>
    </div>
  );
}
