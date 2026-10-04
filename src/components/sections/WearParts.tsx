"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { partsData } from "@/data/parts";

// ── ClickSpark Canvas ──
function ClickSparkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const section = canvas!.parentElement;
    if (!section) return;

    const ctx = canvas!.getContext("2d");
    if (!ctx) return;

    interface Spark {
      x: number; y: number; angle: number; speed: number;
      size: number; start: number; duration: number; color: string;
    }

    let sparks: Spark[] = [];
    let animId: number;

    function resize() {
      canvas!.width = section!.offsetWidth || 1200;
      canvas!.height = section!.offsetHeight || 600;
    }

    resize();

    section.addEventListener("click", (e) => {
      const rect = section.getBoundingClientRect();
      const x = e.clientX - rect.left,
        y = e.clientY - rect.top;
      const now = performance.now();
      for (let i = 0; i < 12; i++) {
        sparks.push({
          x,
          y,
          angle: ((Math.PI * 2) / 12) * i + (Math.random() - 0.5) * 0.3,
          speed: 80 + Math.random() * 80,
          size: 2 + Math.random() * 3,
          start: now,
          duration: 500 + Math.random() * 300,
          color:
            Math.random() > 0.4 ? "#e85c1a" : "#1a8fe8",
        });
      }
    });

    function draw(ts: number) {
      const c = ctx!;
      c.clearRect(0, 0, canvas!.width, canvas!.height);
      sparks = sparks.filter((s) => {
        const elapsed = ts - s.start;
        if (elapsed >= s.duration) return false;
        const p = elapsed / s.duration;
        const ease = 1 - p * p;
        const dist = s.speed * p;
        const x1 = s.x + Math.cos(s.angle) * dist;
        const y1 = s.y + Math.sin(s.angle) * dist;
        const x2 =
          s.x +
          Math.cos(s.angle) *
            (dist + s.size * (1 - p) * 8);
        const y2 =
          s.y +
          Math.sin(s.angle) *
            (dist + s.size * (1 - p) * 8);

        c.save();
        c.globalAlpha = ease;
        c.strokeStyle = s.color;
        c.lineWidth = s.size * (1 - p * 0.7);
        c.beginPath();
        c.moveTo(x1, y1);
        c.lineTo(x2, y2);
        c.stroke();

        c.beginPath();
        c.arc(
          x2,
          y2,
          s.size * (1 - p) * 0.8,
          0,
          Math.PI * 2
        );
        c.fillStyle = s.color;
        c.fill();
        c.restore();
        return true;
      });

      animId = requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);

    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 10 }} />
  );
}

export function WearParts() {
  // Featured parts
  const featuredParts = partsData.slice(0, 6);

  return (
    <section id="parts" className="relative overflow-hidden py-24 border-b border-border-subtle">
      <ClickSparkCanvas />

      {/* Data grid overlay */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(232,92,26,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(232,92,26,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-[2] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div id="partsHeader" className="text-center mb-16">
          <p className="text-xs font-mono text-brand-orange uppercase tracking-[0.25em] mb-3">
            Silo C — Wear Parts &amp; Spares
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-text-primary tracking-tight">
            OEM Part Code{" "}
            <span className="text-gradient-orange">Replacement Parts</span>
          </h2>
          <p className="mt-4 text-sm text-text-secondary max-w-2xl mx-auto leading-relaxed">
            Exact-fit replacement parts with official OEM part codes.
            Engineers with parts manuals find exactly what they need — fast.
          </p>
        </div>

        {/* Part cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredParts.map((part, i) => (
            <Link
              key={part.id}
              href={`/parts/${part.slug}`}
              id={`part${i}`}
              className="group relative bg-bg-card border border-border-subtle rounded-xl p-6 hover:border-brand-orange/40 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              style={{ opacity: 0, transform: "translateY(20px)" }}
            >
              {/* Part code badge */}
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center px-2.5 py-0.5 text-xs font-bold font-mono bg-brand-orange/10 text-brand-orange border border-brand-orange/20 rounded-md tracking-wide">
                  {part.partCode}
                </span>
                <span className="text-[10px] text-text-muted uppercase tracking-wider">{part.category}</span>
              </div>

              {/* Name */}
              <h3 className="text-sm font-bold text-text-primary group-hover:text-brand-orange transition-colors mb-1.5">
                {part.name}
              </h3>

              {/* Material */}
              <p className="text-xs text-text-secondary mb-3">{part.material}</p>

              {/* Compatible models */}
              <div className="mb-4">
                <span className="text-[10px] text-text-muted block mb-1.5">Fits:</span>
                <div className="flex flex-wrap gap-1">
                  {part.compatibleModels.map((m) => (
                    <span key={m} className="text-[10px] font-mono px-2 py-0.5 bg-bg-deep/80 text-text-secondary border border-border-subtle/50 rounded-md">
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key spec */}
              <div className="pt-3 border-t border-border-subtle/50">
                {Object.entries(part.specs).slice(0, 2).map(([key, val]) => (
                  <div key={key} className="flex justify-between py-1">
                    <span className="text-[10px] text-text-muted">{key}</span>
                    <span className="text-[11px] font-mono text-text-primary tabular-nums">{val}</span>
                  </div>
                ))}
              </div>

              {/* Spotlight effect */}
              <div
                className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(400px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(232,92,26,0.08), transparent 80%)",
                }}
              />

              {/* Arrow indicator */}
              <div className="absolute top-6 right-6 w-7 h-7 rounded-full border border-border-default group-hover:border-brand-orange/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-[-4px] group-hover:translate-x-0">
                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-brand-orange">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>

        {/* View all */}
        <div className="text-center mt-12">
          <Link
            href="/parts"
            className="inline-flex items-center gap-2 px-6 py-3 border border-border-default hover:border-brand-orange/40 text-sm font-semibold text-text-secondary hover:text-brand-orange rounded-lg transition-all duration-200 hover:bg-bg-card"
          >
            Browse Full Parts Catalog (280+ SKUs)
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
