"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { pumpModels } from "@/data/pumps";

// ── DotGrid Canvas Background ──
function DotGridCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas!.getContext("2d");
    if (!ctx) return;

    const DOT_R = 1.2;
    const GAP = 28;
    const ACCENT: [number, number, number] = [232, 92, 26];
    const BASE_ALPHA = 0.12;

    let dots: { x: number; y: number; brightness: number }[] = [];
    let W: number, H: number;
    let mouse = { x: -9999, y: -9999 };
    let animId: number;

    function build() {
      W = canvas!.width = canvas!.parentElement?.offsetWidth || 1200;
      H = canvas!.height = canvas!.parentElement?.offsetHeight || 800;
      dots = [];
      const cols = Math.floor(W / (DOT_R * 2 + GAP));
      const rows = Math.floor(H / (DOT_R * 2 + GAP));
      const padX = (W - cols * (DOT_R * 2 + GAP)) / 2;
      const padY = (H - rows * (DOT_R * 2 + GAP)) / 2;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          dots.push({
            x: padX + c * (DOT_R * 2 + GAP) + DOT_R,
            y: padY + r * (DOT_R * 2 + GAP) + DOT_R,
            brightness: 0,
          });
        }
      }
    }

    build();

    const parent = canvas!.parentElement;
    if (!parent) return;

    const onMove = (e: MouseEvent | TouchEvent) => {
      const rect = parent.getBoundingClientRect();
      const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
      const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
      mouse.x = clientX - rect.left;
      mouse.y = clientY - rect.top + parent.scrollTop;
    };

    parent.addEventListener("mousemove", onMove);
    parent.addEventListener("touchmove", onMove);
    parent.addEventListener(
      "mouseleave",
      () => {
        mouse.x = -9999;
        mouse.y = -9999;
      }
    );

    function draw() {
      const c = ctx!;
      c.clearRect(0, 0, W, H);
      const PROX = 120;
      dots.forEach((d) => {
        const dx = d.x - mouse.x,
          dy = d.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const target = dist < PROX ? (1 - dist / PROX) * 0.85 : 0;
        d.brightness += (target - d.brightness) * 0.12;

        const alpha = BASE_ALPHA + d.brightness * (1 - BASE_ALPHA);
        if (d.brightness > 0.01) {
          c.fillStyle = `rgba(${ACCENT[0]},${ACCENT[1]},${ACCENT[2]},${alpha})`;
        } else {
          c.fillStyle = `rgba(74,90,110,${BASE_ALPHA})`;
        }
        c.beginPath();
        c.arc(d.x, d.y, DOT_R + d.brightness * 1.5, 0, Math.PI * 2);
        c.fill();
      });
      animId = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      cancelAnimationFrame(animId);
      parent.removeEventListener("mousemove", onMove);
      parent.removeEventListener("touchmove", onMove);
    };
  }, []);

  return (
    <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }} />
  );
}

export function SiloProducts() {
  // Featured models for display
  const featured = pumpModels.slice(0, 6);

  return (
    <section id="products" className="relative overflow-hidden py-24 border-b border-border-subtle">
      {/* DotGrid background */}
      <DotGridCanvas />

      {/* Data grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(232,92,26,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(232,92,26,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          zIndex: 0,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs font-mono text-brand-orange uppercase tracking-[0.25em] mb-3">
            Silo B — Product Range
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-text-primary tracking-tight">
            Warman-Equivalent{" "}
            <span className="text-gradient-orange">Slurry Pumps</span>
          </h2>
          <p className="mt-4 text-sm text-text-secondary max-w-2xl mx-auto leading-relaxed">
            Complete range of centrifugal slurry pumps with <strong>100% interchangeability</strong> to
            Warman AH/HH/G/SP series. High Chrome A05, Rubber R55, and custom alloys available.
          </p>
        </div>

        {/* Model cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((model, i) => (
            <Link
              key={model.id}
              href={`/pumps/${model.slug}`}
              id={`siloCard${i}`}
              className="group relative bg-bg-card border border-border-subtle rounded-xl p-6 hover:border-brand-orange/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(232,92,26,0.08)]"
              style={{ opacity: 0, transform: "translateY(20px)" }}
            >
              {/* Series badge */}
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center px-2.5 py-0.5 text-[10px] font-bold font-mono bg-brand-orange/10 text-brand-orange border border-brand-orange/20 rounded-md uppercase tracking-wider">
                  {model.series} Series
                </span>
                <span className="text-[10px] font-mono text-text-muted">{model.modelCode}</span>
              </div>

              {/* Title */}
              <h3 className="text-base font-bold text-text-primary group-hover:text-brand-orange transition-colors mb-2">
                {model.displayName}
              </h3>

              {/* Description */}
              <p className="text-xs text-text-muted leading-relaxed line-clamp-2 mb-4">
                {model.description}
              </p>

              {/* Specs grid */}
              <div className="grid grid-cols-2 gap-2.5 mb-4">
                <div className="bg-bg-deep/60 rounded-md p-2.5 border border-border-subtle/50">
                  <div className="text-[9px] font-mono text-text-muted uppercase tracking-wider">Flow</div>
                  <div className="text-sm font-bold text-text-primary tabular-nums">
                    {model.maxFlowM3H.toLocaleString()}<span className="text-[10px] text-text-muted ml-0.5">m³/h</span>
                  </div>
                </div>
                <div className="bg-bg-deep/60 rounded-md p-2.5 border border-border-subtle/50">
                  <div className="text-[9px] font-mono text-text-muted uppercase tracking-wider">Head</div>
                  <div className="text-sm font-bold text-text-primary tabular-nums">
                    {model.maxHeadM}<span className="text-[10px] text-text-muted ml-0.5">m</span>
                  </div>
                </div>
                <div className="bg-bg-deep/60 rounded-md p-2.5 border border-border-subtle/50">
                  <div className="text-[9px] font-mono text-text-muted uppercase tracking-wider">Inlet</div>
                  <div className="text-sm font-bold text-text-primary tabular-nums">
                    {model.inletMM}<span className="text-[10px] text-text-muted ml-0.5">mm</span>
                  </div>
                </div>
                <div className="bg-bg-deep/60 rounded-md p-2.5 border border-border-subtle/50">
                  <div className="text-[9px] font-mono text-text-muted uppercase tracking-wider">Outlet</div>
                  <div className="text-sm font-bold text-text-primary tabular-nums">
                    {model.outletMM}<span className="text-[10px] text-text-muted ml-0.5">mm</span>
                  </div>
                </div>
              </div>

              {/* Materials */}
              <div className="flex flex-wrap gap-1.5">
                {model.materials.map((mat) => (
                  <span key={mat} className="text-[10px] px-2 py-0.5 bg-bg-elevated/50 text-text-secondary border border-border-subtle rounded-md">
                    {mat}
                  </span>
                ))}
              </div>

              {/* Arrow indicator */}
              <div className="absolute top-6 right-6 w-7 h-7 rounded-full border border-border-default group-hover:border-brand-orange/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-[-4px] group-hover:translate-x-0">
                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-brand-orange">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>

              {/* Spotlight effect overlay */}
              <div
                className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(400px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(232,92,26,0.06), transparent 80%)",
                }}
              />
            </Link>
          ))}
        </div>

        {/* View all CTA */}
        <div className="text-center mt-12">
          <Link
            href="/pumps"
            className="inline-flex items-center gap-2 px-6 py-3 border border-border-default hover:border-brand-orange/40 text-sm font-semibold text-text-secondary hover:text-brand-orange rounded-lg transition-all duration-200 hover:bg-bg-card"
          >
            View All 280+ Models
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
