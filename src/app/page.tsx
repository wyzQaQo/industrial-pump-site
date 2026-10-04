import { Hero } from "@/components/sections/Hero";
import { SiloProducts } from "@/components/sections/SiloProducts";
import { Solutions } from "@/components/sections/Solutions";
import { TrustSection } from "@/components/sections/TrustSection";
import { WearParts } from "@/components/sections/WearParts";
import { CTA } from "@/components/sections/CTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SiloProducts />
      <Solutions />
      {/* PDP Preview Section — Featured Model */}
      <PDPPreview />
      <TrustSection />
      <WearParts />
      <CTA />
    </>
  );
}

// ── Inline PDP preview section for homepage ──
function PDPPreview() {
  return (
    <section className="relative overflow-hidden py-24 bg-bg-surface border-b border-border-subtle">
      {/* Scan line effect */}
      <div className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-brand-blue/60 to-transparent pointer-events-none z-[4] animate-scan" />

      {/* Data grid overlay */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(232,92,26,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(232,92,26,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-[3] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Info */}
          <div>
            <p className="text-xs font-mono text-brand-orange uppercase tracking-[0.25em] mb-3">
              Product Detail Preview — 8/6E-AH
            </p>
            <h2 className="text-2xl sm:text-3xl font-black text-text-primary tracking-tight mb-2">
              <span className="text-gradient-orange">8/6E-AH</span> Heavy Duty Slurry Pump
            </h2>
            <p className="text-sm text-text-secondary leading-relaxed mb-6">
              The most popular size in the AH series. Heavy-duty design handles abrasive slurries in mining,
              dredging, and industrial applications worldwide.{" "}
              <strong className="text-text-primary">100% interchangeable with Warman.</strong>
            </p>

            {/* Spec table */}
            <div className="bg-bg-card border border-border-subtle rounded-xl overflow-hidden">
              <table className="w-full text-sm">
                <tbody>
                  {[
                    ["Inlet / Outlet", "152 mm / 102 mm (6\" / 4\")"],
                    ["Max Flow", "720 m³/h"],
                    ["Max Head", "75 m"],
                    ["Speed Range", "450 – 2500 RPM"],
                    ["Solids Content", "Up to 65% by weight", true],
                    ["Materials Available", "A05 High Chrome, R55 Rubber, A49 Steel, Ceramic Composite", true],
                    ["Weight (wet end)", "~420 kg", false],
                    ["Power Rating", "Up to 315 kW (420 HP)", false],
                  ].map(([label, value, highlight], i) => (
                    <tr
                      key={i}
                      className={
                        "border-b border-border-subtle last:border-b-0" +
                        (highlight ? " bg-brand-orange/[0.04]" : "")
                      }
                    >
                      <td className="px-5 py-3 text-xs font-mono text-text-muted whitespace-nowrap w-[40%]">
                        {label}
                      </td>
                      <td className={`px-5 py-3 ${highlight ? "text-text-primary font-semibold" : "text-text-secondary"} text-xs`}>
                        {value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Model selector pills */}
            <div className="flex flex-wrap gap-2 mt-5">
              {["1.5/1B-AH", "3/2C-AH", "4/3C-AH", "6/4E-AH ★", "8/6E-AH ★", "10/8ST-AH", "12/10ST-AH", "14/12ST-AH"].map((model) => (
                <button
                  key={model}
                  className={`px-3 py-1.5 text-[11px] font-mono rounded-md border transition-all duration-200 ${
                    model.includes("★")
                      ? "border-brand-orange/40 bg-brand-orange/8 text-brand-orange"
                      : "border-border-default bg-bg-deep/50 text-text-muted hover:text-text-secondary hover:border-border-strong"
                  }`}
                >
                  {model.replace(" ★", "")}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Performance chart + pump visual */}
          <div className="space-y-6">
            {/* Canvas performance curve */}
            <PerformanceCurve />

            {/* Exploded view */}
            <div className="bg-bg-card border border-border-subtle rounded-xl p-6">
              <h4 className="text-xs font-bold text-text-muted uppercase tracking-wider mb-4">Exploded View — Wet End Assembly</h4>
              <svg viewBox="0 0 400 280" className="w-full h-auto" role="img" aria-label="8/6E-AH slurry pump exploded view showing impeller F6147A05, volute liner E4145A05, throatbush F6110A05, frame plate liner insert">
                <defs>
                  <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                    <polygon points="0 0, 8 3, 0 6" fill="#e85c1a" />
                  </marker>
                </defs>
                {/* Volute casing outline */}
                <ellipse cx="200" cy="150" rx="120" ry="95" fill="none" stroke="#4d6070" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.4" />

                {/* Part callouts */}
                {/* 1. Impeller */}
                <g className="cursor-pointer group">
                  <circle cx="200" cy="150" r="35" fill="#e85c1a" fillOpacity="0.15" stroke="#e85c1a" strokeWidth="1.5" />
                  <line x1="235" y1="130" x2="300" y2="100" stroke="#e85c1a" strokeWidth="1" markerEnd="url(#arrowhead)" opacity="0.6" />
                  <rect x="302" y="88" width="90" height="28" rx="4" fill="#111a24" stroke="#e85c1a" strokeWidth="0.8" opacity="0.9" />
                  <text x="347" y="106" textAnchor="middle" fill="#e85c1a" fontSize="10" fontFamily="monospace" fontWeight="bold">F6147A05</text>
                  <text x="347" y="118" textAnchor="middle" fill="#8ba0b4" fontSize="8">Impeller · A05</text>
                </g>
                {/* 2. Volute Liner */}
                <g className="cursor-pointer group">
                  <ellipse cx="200" cy="150" rx="80" ry="62" fill="none" stroke="#1a8fe8" strokeWidth="2" strokeDasharray="6 3" opacity="0.5" />
                  <line x1="275" y1="175" x2="310" y2="200" stroke="#1a8fe8" strokeWidth="1" markerEnd="url(#arrowhead)" opacity="0.6" />
                  <rect x="312" y="188" width="82" height="28" rx="4" fill="#111a24" stroke="#1a8fe8" strokeWidth="0.8" opacity="0.9" />
                  <text x="353" y="206" textAnchor="middle" fill="#1a8fe8" fontSize="10" fontFamily="monospace" fontWeight="bold">E4145A05</text>
                  <text x="353" y="218" textAnchor="middle" fill="#8ba0b4" fontSize="8">Volute Liner</text>
                </g>
                {/* 3. Throatbush */}
                <g className="cursor-pointer group">
                  <circle cx="140" cy="110" r="18" fill="none" stroke="#f59e0b" strokeWidth="1.5" opacity="0.5" />
                  <line x1="125" y1="98" x2="70" y2="60" stroke="#f59e0b" strokeWidth="1" markerEnd="url(#arrowhead)" opacity="0.6" />
                  <rect x="8" y="48" width="78" height="28" rx="4" fill="#111a24" stroke="#f59e0b" strokeWidth="0.8" opacity="0.9" />
                  <text x="47" y="66" textAnchor="middle" fill="#f59e0b" fontSize="10" fontFamily="monospace" fontWeight="bold">F6110A05</text>
                  <text x="47" y="78" textAnchor="middle" fill="#8ba0b4" fontSize="8">Throatbush</text>
                </g>
                {/* 4. Frame Plate */}
                <g className="cursor-pointer group">
                  <line x1="140" y1="195" x2="70" y2="230" stroke="#4d6070" strokeWidth="1" markerEnd="url(#arrowhead)" opacity="0.5" />
                  <rect x="8" y="218" width="72" height="28" rx="4" fill="#111a24" stroke="#4d6070" strokeWidth="0.8" opacity="0.9" />
                  <text x="44" y="236" textAnchor="middle" fill="#8ba0b4" fontSize="10" fontFamily="monospace" fontWeight="bold">F6010</text>
                  <text x="44" y="248" textAnchor="middle" fill="#4d6070" fontSize="8">Frame Plate</text>
                </g>
                {/* Center label */}
                <text x="200" y="154" textAnchor="middle" fill="#e85c1a" fontSize="9" fontFamily="monospace" fontWeight="bold" opacity="0.7">8/6E-AH WET END</text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Canvas Performance Curve ──
function PerformanceCurve() {
  return (
    <div className="bg-bg-card border border-border-subtle rounded-xl p-6">
      <h4 className="text-xs font-bold text-text-muted uppercase tracking-wider mb-4">
        H-Q Performance Curve — 8/6E-AH @ 1480 RPM, A05 Liners
      </h4>
      <div className="relative w-full aspect-[2/1] min-h-[180px]">
        <canvas id="performance-chart-home" className="w-full h-full rounded-md" />
      </div>
    </div>
  );
}
