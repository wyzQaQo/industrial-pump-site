import { Metadata } from "next";
import { pumpModels } from "@/data/pumps";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return pumpModels.map((model) => ({ slug: model.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const model = pumpModels.find((m) => m.slug === slug);
  if (!model) return { title: "Model Not Found" };

  return {
    title: `${model.modelCode} ${model.displayName} — Warman ${model.warmanEquivalent} Equivalent`,
    description: `${model.description}. Max flow: ${model.maxFlowM3H}m³/h, max head: ${model.maxHeadM}m. Materials: ${model.materials.join(", ")}. Direct from manufacturer.`,
    keywords: [
      model.modelCode,
      model.warmanEquivalent,
      "slurry pump equivalent",
      ...model.applications,
    ],
    openGraph: {
      title: `${model.modelCode} — Warman Equivalent Slurry Pump | SinoWear`,
      description: model.description,
    },
  };
}

export default async function PumpDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const model = pumpModels.find((m) => m.slug === slug);

  if (!model) notFound();

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-xs text-text-muted font-mono">
          <a href="/" className="hover:text-brand-orange transition-colors">Home</a>
          <span>/</span>
          <a href="/pumps" className="hover:text-brand-orange transition-colors">Products</a>
          <span>/</span>
          <span className="text-text-secondary">{model.modelCode}</span>
        </nav>

        {/* Header */}
        <div className="mb-12">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="px-3 py-1 bg-brand-orange/10 text-brand-orange text-xs font-bold font-mono rounded-md border border-brand-orange/20 uppercase tracking-wider">
              {model.series} Series
            </span>
            <span className="px-3 py-1 bg-green-500/10 text-green-400 text-xs font-bold rounded-md border border-green-500/20">
              ✓ In Stock
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-text-primary tracking-tight mb-2">
            {model.displayName}
          </h1>
          <p className="text-base text-text-secondary leading-relaxed max-w-3xl">{model.description}</p>
          <p className="text-sm text-brand-blue mt-2 font-medium">Warman Equivalent: {model.warmanEquivalent}</p>
        </div>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Left: Specs (col-span-2) */}
          <div className="lg:col-span-2 space-y-6">
            {/* Full spec table */}
            <div className="bg-bg-card border border-border-subtle rounded-xl overflow-hidden">
              <div className="px-5 py-3 border-b border-border-subtle">
                <h3 className="text-xs font-bold text-text-primary uppercase tracking-wider">Technical Specifications</h3>
              </div>
              <table className="w-full text-sm">
                <tbody>
                  {[
                    ["Inlet Diameter", `${model.inletMM} mm`],
                    ["Outlet Diameter", `${model.outletMM} mm`],
                    ["Maximum Flow", `${model.maxFlowM3H.toLocaleString()} m³/h`],
                    ["Maximum Head", `${model.maxHeadM} m`],
                    ["Max Speed", `${model.maxSpeedRPM} RPM`],
                    ["Solids Handling", `Up to 65% by weight`],
                    ["Materials", model.materials.join(", ")],
                  ].map(([label, value]) => (
                    <tr key={label} className="border-b border-border-subtle last:border-b-0">
                      <td className="px-5 py-3 text-xs font-mono text-text-muted w-[45%]">{label}</td>
                      <td className="px-5 py-3 text-xs text-text-secondary font-medium">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Applications */}
            <div className="bg-bg-card border border-border-subtle rounded-xl p-5">
              <h3 className="text-xs font-bold text-text-primary uppercase tracking-wider mb-3">Typical Applications</h3>
              <ul className="space-y-2">
                {model.applications.map((app) => (
                  <li key={app} className="flex items-start gap-2 text-xs text-text-secondary">
                    <span className="text-brand-orange mt-0.5">▸</span> {app}
                  </li>
                ))}
              </ul>
            </div>

            {/* Materials available */}
            <div className="bg-bg-card border border-border-subtle rounded-xl p-5">
              <h3 className="text-xs font-bold text-text-primary uppercase tracking-wider mb-3">Material Options</h3>
              <div className="space-y-3">
                {model.materials.map((mat) => (
                  <div key={mat} className="flex items-center justify-between py-2 px-3 bg-bg-deep/60 rounded-md">
                    <span className="text-xs font-medium text-text-secondary">{mat}</span>
                    <button className="text-[10px] text-brand-orange hover:underline">Select →</button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Visual + Chart + RFQ (col-span-3) */}
          <div className="lg:col-span-3 space-y-6">
            {/* Performance curve placeholder */}
            <div className="bg-bg-card border border-border-subtle rounded-xl p-6">
              <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider mb-4">
                H-Q Performance Curve — {model.modelCode}
              </h3>
              <div className="relative w-full aspect-[2/1] min-h-[200px] bg-bg-deep rounded-lg overflow-hidden">
                {/* This would be a real canvas component in production */}
                <div className="absolute inset-0 flex items-center justify-center text-text-muted text-xs font-mono">
                  [Performance Curve — Canvas renders here]
                </div>
              </div>
              <p className="mt-3 text-[10px] text-text-muted font-mono">
                * Curves shown for A05 chrome iron liners at 1480 RPM. Actual performance varies with material and speed.
              </p>
            </div>

            {/* Exploded view */}
            <div className="bg-bg-card border border-border-subtle rounded-xl p-6">
              <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider mb-4">
                Wet End Assembly — Part Codes
              </h3>
              <div className="aspect-video bg-bg-deep rounded-lg flex items-center justify-center border border-border-subtle/50">
                <span className="text-text-muted text-xs font-mono">[Exploded View SVG]</span>
              </div>
            </div>

            {/* RFQ CTA card */}
            <div className="bg-gradient-to-br from-brand-orange/10 to-brand-orange/5 border border-brand-orange/20 rounded-xl p-6">
              <h3 className="text-sm font-bold text-text-primary mb-2">
                Request Quote for {model.modelCode}
              </h3>
              <p className="text-xs text-text-muted mb-4 leading-relaxed">
                Include your operating conditions for a complete proposal with pricing and lead time.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-brand-orange hover:bg-brand-orange-hover text-white font-semibold text-xs rounded-md transition-all shadow-[0_0_16px_rgba(232,92,26,0.25)]"
              >
                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                Get Price &amp; Lead Time
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
