import { Metadata } from "next";
import Link from "next/link";
import { solutionsData, industries } from "@/data/solutions";

export const metadata: Metadata = {
  title: "Industry Slurry Pump Solutions | Mining, Dredging, Coal, Power Plant",
  description:
    "Engineered slurry handling solutions for gold mining, coal preparation, river dredging, power plant ash handling, and more. Complete systems with technical support.",
  openGraph: {
    title: "Slurry Pump Application Solutions | SinoWear Pump",
    description: "Complete slurry solutions for every industry.",
  },
};

export default function SolutionsPage() {
  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs font-mono text-brand-blue uppercase tracking-[0.25em] mb-3">
            Silo A — Application Solutions
          </p>
          <h1 className="text-4xl sm:text-5xl font-black text-text-primary tracking-tight mb-4">
            Engineered for Your{" "}
            <span style={{ color: "#1a8fe8" }}>Industry</span>
          </h1>
          <p className="text-sm text-text-secondary max-w-2xl mx-auto leading-relaxed mt-4">
            From gold mines to river dredging operations — we deliver complete slurry handling solutions
            tailored to your specific operating conditions and material requirements.
          </p>
        </div>

        {/* Industries grid */}
        <div className="mb-16">
          <h2 className="text-lg font-bold text-text-primary text-center mb-8">Industries We Serve</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {industries.map((ind) => (
              <div key={ind.name} className="bg-bg-card border border-border-subtle rounded-xl p-4 text-center hover:border-brand-blue/30 transition-all duration-300 hover:-translate-y-0.5 cursor-default">
                <span className="text-2xl block mb-2">{ind.icon}</span>
                <div className="text-xs font-bold text-text-primary">{ind.name}</div>
                <div className="text-[10px] text-text-muted font-mono mt-1">{ind.count} projects</div>
              </div>
            ))}
          </div>
        </div>

        {/* Solution cards */}
        <div className="space-y-4" id="solutions-list">
          {solutionsData.map((sol) => (
            <Link
              key={sol.id}
              href={`/solutions/${sol.slug}`}
              className="group block bg-bg-card border border-border-subtle rounded-xl p-7 hover:border-brand-blue/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_4px_24px_rgba(26,143,232,0.06)]"
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:gap-8">
                {/* Left content */}
                <div className="flex-1">
                  <div className="flex items-start gap-4 mb-3">
                    <span className="text-3xl shrink-0">{sol.icon}</span>
                    <div>
                      <h2 className="text-base font-bold text-text-primary group-hover:text-brand-blue transition-colors leading-snug">
                        {sol.title}
                      </h2>
                      <p className="text-[11px] font-mono text-brand-blue/60 mt-1">{`sinoearpump.com/solutions/${sol.slug}`}</p>
                    </div>
                  </div>

                  <p className="text-sm text-text-secondary leading-relaxed mb-4 mt-2">
                    {sol.longDescription}
                  </p>

                  {/* Challenges & Benefits */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
                    <div>
                      <h4 className="text-[10px] font-bold text-text-muted uppercase tracking-wider mb-2">Challenges We Solve</h4>
                      <ul className="space-y-1.5">
                        {sol.challenges.map((ch) => (
                          <li key={ch} className="flex items-start gap-2 text-xs text-text-secondary">
                            <span className="text-red-400 mt-0.5">✕</span> {ch}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-[10px] font-bold text-green-400/80 uppercase tracking-wider mb-2">Our Benefits</h4>
                      <ul className="space-y-1.5">
                        {sol.benefits.map((b) => (
                          <li key={b} className="flex items-start gap-2 text-xs text-text-secondary">
                            <span className="text-green-400 mt-0.5">✓</span> {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Keywords (for SEO context) */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {sol.keywords.map((kw) => (
                      <span key={kw} className="text-[9px] font-mono px-2 py-0.5 bg-bg-elevated/50 text-brand-blue/60 border border-border-subtle rounded-md truncate max-w-[200px]">
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right: Recommended models + arrow */}
                <div className="lg:w-64 shrink-0 mt-6 lg:mt-0">
                  <div className="bg-bg-deep/60 rounded-lg p-4 border border-border-subtle/50">
                    <h4 className="text-[10px] font-bold text-text-muted uppercase tracking-wider mb-3">Recommended Models</h4>
                    <div className="space-y-2">
                      {sol.recommendedModels.map((m) => (
                        <a key={m} href={`/pumps`} className="block px-3 py-2 bg-bg-card rounded-md text-xs font-mono text-brand-orange hover:bg-brand-orange/10 transition-colors">
                          {m} →
                        </a>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-end mt-4 text-brand-blue opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-xs font-medium">Read full solution →</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
