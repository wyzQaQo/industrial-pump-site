"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { solutionsData } from "@/data/solutions";

// ── Radar Canvas Background ──
function RadarCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas!.getContext("2d");
    if (!ctx) return;

    let W: number, H: number;
    let t = 0;
    let animId: number;

    function resize() {
      W = canvas!.width = canvas!.parentElement?.offsetWidth || 1200;
      H = canvas!.height = canvas!.parentElement?.offsetHeight || 800;
    }

    resize();

    function draw() {
      const c = ctx!;
      c.clearRect(0, 0, W, H);
      const cx = W * 0.85,
        cy = H * 0.25;
      const maxR = Math.min(W, H) * 0.35;
      t += 0.008;

      // Rings
      for (let i = 1; i <= 4; i++) {
        const r = (i / 4) * maxR;
        const fade =
          (Math.sin(t * 1.5 - i * 0.6) * 0.5 + 0.5) * 0.3 + 0.05;
        c.beginPath();
        c.arc(cx, cy, r, 0, Math.PI * 2);
        c.strokeStyle = `rgba(232,92,26,${fade})`;
        c.lineWidth = 0.8;
        c.stroke();
      }

      // Spokes
      for (let s = 0; s < 4; s++) {
        const angle = (s / 4) * Math.PI * 2 + t * 0.3;
        c.beginPath();
        c.moveTo(cx, cy);
        c.lineTo(
          cx + Math.cos(angle) * maxR,
          cy + Math.sin(angle) * maxR
        );
        c.strokeStyle = "rgba(232,92,26,0.06)";
        c.lineWidth = 0.8;
        c.stroke();
      }

      // Sweep beam
      const sweepAngle = t * 1.2;
      c.beginPath();
      c.moveTo(cx, cy);
      c.arc(cx, cy, maxR, sweepAngle - 0.4, sweepAngle);
      c.closePath();
      const beamGrad = c.createRadialGradient(
        cx, cy, 0, cx, cy, maxR
      );
      beamGrad.addColorStop(0, "rgba(232,92,26,0.15)");
      beamGrad.addColorStop(0.7, "rgba(232,92,26,0.05)");
      beamGrad.addColorStop(1, "rgba(232,92,26,0)");
      c.fillStyle = beamGrad;
      c.fill();

      // Leading edge
      c.beginPath();
      c.moveTo(cx, cy);
      c.lineTo(
        cx + Math.cos(sweepAngle) * maxR,
        cy + Math.sin(sweepAngle) * maxR
      );
      c.strokeStyle = "rgba(232,92,26,0.5)";
      c.lineWidth = 1.5;
      c.stroke();

      // Blip dots
      const blipAngles = [0.5, 1.8, 3.2, 4.6];
      blipAngles.forEach((ba, i) => {
        const br = maxR * [0.4, 0.65, 0.3, 0.55][i];
        const bx = cx + Math.cos(ba) * br;
        const by = cy + Math.sin(ba) * br;
        const blipAge =
          ((t * 1.2 - ba) % (Math.PI * 2) + Math.PI * 2) %
          (Math.PI * 2);
        if (blipAge < 1.5) {
          const fade = Math.max(0, 1 - blipAge / 1.5);
          c.beginPath();
          c.arc(bx, by, 3 + blipAge * 2, 0, Math.PI * 2);
          c.fillStyle = `rgba(26,143,232,${fade * 0.5})`;
          c.fill();
          c.beginPath();
          c.arc(bx, by, 2, 0, Math.PI * 2);
          c.fillStyle = `rgba(26,143,232,${fade})`;
          c.fill();
        }
      });

      animId = requestAnimationFrame(draw);
    }

    draw();

    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-40" style={{ zIndex: 0 }} />
  );
}

export function Solutions() {
  return (
    <section id="solutions" className="relative overflow-hidden py-24 border-b border-border-subtle">
      <RadarCanvas />

      {/* Ambient corner glows */}
      <div className="absolute top-[-200px] left-[-200px] w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(26,143,232,0.06) 0%, transparent 70%)" }}
      />
      <div className="absolute bottom-[-200px] right-[-200px] w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(232,92,26,0.06) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs font-mono text-brand-blue uppercase tracking-[0.25em] mb-3">
            Silo A — Application Solutions
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-text-primary tracking-tight">
            Engineered for Your{" "}
            <span style={{ color: "#1a8fe8" }}>Industry</span>
          </h2>
          <p className="mt-4 text-sm text-text-secondary max-w-2xl mx-auto leading-relaxed">
            From gold mining to river dredging — we deliver complete slurry handling solutions
            tailored to your specific operating conditions.
          </p>
        </div>

        {/* Solution cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {solutionsData.map((sol, i) => (
            <Link
              key={sol.id}
              href={`/solutions/${sol.slug}`}
              id={`sol${i}`}
              className="group relative bg-bg-card border border-border-subtle rounded-xl p-6 hover:border-brand-blue/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(26,143,232,0.06)]"
              style={{ opacity: 0, transform: "translateY(20px)" }}
            >
              {/* Icon */}
              <span className="text-3xl block mb-3">{sol.icon}</span>

              {/* Title */}
              <h3 className="text-sm font-bold text-text-primary group-hover:text-brand-blue transition-colors mb-2 leading-snug">
                {sol.title}
              </h3>

              {/* Description */}
              <p className="text-xs text-text-muted leading-relaxed line-clamp-3 mb-4">
                {sol.description}
              </p>

              {/* Keyword pills */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {sol.keywords.slice(0, 3).map((kw) => (
                  <span key={kw} className="text-[9px] font-mono px-2 py-0.5 bg-brand-blue/[0.06] text-brand-blue/70 border border-brand-blue/10 rounded-md truncate max-w-[140px]">
                    {kw}
                  </span>
                ))}
                {sol.keywords.length > 3 && (
                  <span className="text-[9px] px-2 py-0.5 bg-bg-elevated/50 text-text-muted rounded-md">
                    +{sol.keywords.length - 3}
                  </span>
                )}
              </div>

              {/* Recommended models */}
              <div className="flex items-center justify-between pt-3 border-t border-border-subtle/50">
                <span className="text-[10px] text-text-muted">Recommended:</span>
                <span className="text-[10px] font-mono text-brand-orange">{sol.recommendedModels[0]}</span>
              </div>

              {/* Arrow */}
              <div className="absolute top-6 right-6 w-7 h-7 rounded-full border border-border-default group-hover:border-brand-blue/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-[-4px] group-hover:translate-x-0">
                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-brand-blue">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
