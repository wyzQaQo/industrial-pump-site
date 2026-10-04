"use client";

import { useEffect, useRef } from "react";

// ── FloatingLines Canvas ──
function FloatingLinesCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas!.getContext("2d");
    if (!ctx) return;

    let W: number, H: number, t = 0;
    let mouse = { x: 0.5, y: 0.5 };
    let animId: number;

    function resize() {
      W = canvas!.width = canvas!.parentElement?.offsetWidth || 1200;
      H = canvas!.height = canvas!.parentElement?.offsetHeight || 600;
    }

    resize();

    const parent = canvas!.parentElement;
    if (!parent) return;

    parent.addEventListener("mousemove", (e) => {
      const rect = parent.getBoundingClientRect();
      mouse.x = (e.clientX - rect.left) / W;
      mouse.y = (e.clientY - rect.top) / H;
    });

    const LINE_COUNT = 18;

    interface LineDef {
      yBase: number; phase: number; amp: number;
      freq: number; speed: number; color: [number, number, number];
    }

    const lines: LineDef[] = Array.from({ length: LINE_COUNT }, () => ({
      yBase: Math.random(),
      phase: Math.random() * Math.PI * 2,
      amp: 0.02 + Math.random() * 0.03,
      freq: 1.5 + Math.random() * 2,
      speed: 0.3 + Math.random() * 0.4,
      color:
        Math.random() > 0.8
          ? [232, 92, 26]
          : Math.random() > 0.85
            ? [26, 143, 232]
            : [74, 90, 110],
    }));

    function draw() {
      const c = ctx!;
      c.clearRect(0, 0, W, H);
      t += 0.006;

      lines.forEach((line) => {
        c.beginPath();

        for (let x = 0; x <= W; x += 4) {
          const nx = x / W;
          const disp =
            Math.sin(
              nx * line.freq * Math.PI * 2 + t * line.speed + line.phase
            ) * line.amp;
          const mouseDisp =
            Math.exp(-((nx - mouse.x) ** 2) / 0.05) *
            (mouse.y - 0.5) *
            0.08;
          const y = (line.yBase + disp + mouseDisp) * H;

          if (x === 0) c.moveTo(x, y);
          else c.lineTo(x, y);
        }

        const [r, g, b] = line.color;
        const alpha =
          0.08 + Math.abs(Math.sin(t * line.speed + line.phase)) * 0.08;
        c.strokeStyle = `rgba(${r},${g},${b},${alpha})`;
        c.lineWidth =
          line.color[0] === 232 ? 1.5 : 0.8;
        c.stroke();
      });

      animId = requestAnimationFrame(draw);
    }

    draw();

    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-35" style={{ zIndex: 0 }} />
  );
}

const trustMetrics = [
  {
    value: "28+",
    label: "Years Manufacturing Experience",
    icon: "🏭",
  },
  {
    value: "63+",
    label: "Countries Shipped To",
    icon: "🌍",
  },
  {
    value: "280+",
    label: "Pump Models & Variants",
    icon: "⚙️",
  },
  {
    value: "15",
    label: "Days Average Lead Time",
    icon: "📦",
  },
  {
    value: "99.7%",
    label: "On-Time Delivery Rate",
    icon: "✅",
  },
  {
    value: "ISO 9001",
    label: "Quality Management System",
    icon: "🏆",
  },
];

export function TrustSection() {
  return (
    <section id="quality" className="relative overflow-hidden py-24 bg-bg-surface">
      <FloatingLinesCanvas />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs font-mono text-text-muted uppercase tracking-[0.25em] mb-3">
            Why Engineers Choose Us
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-text-primary tracking-tight">
            Built on{" "}
            <span className="text-gradient-orange">Trust &amp; Performance</span>
          </h2>
          <p className="mt-4 text-sm text-text-secondary max-w-2xl mx-auto leading-relaxed">
            Every pump and wear part undergoes rigorous testing before shipment.
            Our quality management system ensures consistent performance in the harshest operating conditions.
          </p>
        </div>

        {/* Metrics grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {trustMetrics.map((metric, i) => (
            <div
              key={i}
              id={`tm${i}`}
              className="bg-bg-card border border-border-subtle rounded-xl p-6 text-center hover:border-brand-orange/30 transition-all duration-300"
              style={{ opacity: 0, transform: "translateX(-20px)" }}
            >
              <span className="text-2xl block mb-2">{metric.icon}</span>
              <div className="text-2xl sm:text-3xl font-black text-brand-orange tabular-nums tracking-tight">
                {metric.value}
              </div>
              <div className="text-xs text-text-muted mt-1.5 leading-relaxed">
                {metric.label}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications row */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-6 opacity-50">
          {["ISO 9001:2015", "CE Marked", "SGS Tested", "BV Verified"].map(
            (cert) => (
              <span
                key={cert}
                className="px-4 py-2 border border-border-subtle rounded-lg text-[11px] font-mono text-text-muted tracking-wider"
              >
                {cert}
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
