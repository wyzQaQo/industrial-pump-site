"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// ── Particle Canvas Background ──
function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W: number, H: number;
    let animationId: number;

    const ORANGE = "#e85c1a";
    const BLUE = "#1a8fe8";
    const GREY = "#4d6070";

    interface P {
      x: number; y: number; vx: number; vy: number;
      size: number; color: string; alpha: number;
    }

    const particles: P[] = [];

    function resize() {
      W = canvas!.width = canvas!.offsetWidth || window.innerWidth * 0.5;
      H = canvas!.height = canvas!.offsetHeight || 600;
      particles.length = 0;
      for (let i = 0; i < 160; i++) particles.push(createParticle());
    }

    function createParticle(): P {
      return {
        x: Math.random() * (W || 800),
        y: Math.random() * (H || 600),
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 1.5 + 0.4,
        color: [ORANGE, BLUE, GREY, GREY, GREY][
          Math.floor(Math.random() * 5)
        ],
        alpha: Math.random() * 0.5 + 0.15,
      };
    }

    function drawConnections() {
      const maxDist = 100;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < maxDist) {
            const c = ctx!;
            c.save();
            c.globalAlpha = ((1 - d / maxDist) * 0.08);
            c.strokeStyle = "#e85c1a";
            c.lineWidth = 0.5;
            c.beginPath();
            c.moveTo(particles[i].x, particles[i].y);
            c.lineTo(particles[j].x, particles[j].y);
            c.stroke();
            c.restore();
          }
        }
      }
    }

    function loop() {
      const c = ctx!;
      c.clearRect(0, 0, W, H);
      drawConnections();
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > W || p.y < 0 || p.y > H)
          Object.assign(p, createParticle());
        c.save();
        c.globalAlpha = p.alpha;
        c.fillStyle = p.color;
        c.beginPath();
        c.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        c.fill();
        c.restore();
      });
      animationId = requestAnimationFrame(loop);
    }

    resize();
    loop();
    const onResize = () => resize();
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ zIndex: 0 }}
    />
  );
}

// ── Decrypted Text Effect ──
function DecryptedText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%";
    let iter = 0;
    const total = 18;
    el.style.opacity = "1";

    const delay = setTimeout(() => {
      const interval = setInterval(() => {
        el.textContent = text
          .split("")
          .map((ch, i) =>
            i < iter ? ch : ch === " " ? " " : chars[Math.floor(Math.random() * chars.length)]
          )
          .join("");

        if (iter >= text.length) clearInterval(interval);
        iter += 0.55;
      }, 38);
    }, 900);

    return () => {
      clearTimeout(delay);
    };
  }, [text]);

  return (
    <span ref={ref} className={className} style={{ opacity: 0 }}>
      {text}
    </span>
  );
}

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Set initial state
    const elements = [
      "#heroEyebrow",
      "#heroHeadline",
      "#heroSub",
      "#heroActions",
      "#heroStats",
      "#heroPumpVisual",
    ];

    gsap.set(elements, { opacity: 0, y: 30 });

    // Hero entrance animation
    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
    });

    elements.forEach((sel, i) => {
      tl.to(
        sel,
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
        },
        i * 0.12 + 0.3
      );
    });

    // Stats counter animation on scroll
    ScrollTrigger.create({
      trigger: "#heroStats",
      start: "top 85%",
      once: true,
      onEnter: () => {
        const counters = document.querySelectorAll("#heroStats [data-count-target]");
        counters.forEach((el) => {
          const target = (el as HTMLElement).dataset.countTarget || "";
          const isPercent = target.includes("%");
          const num = parseInt(target.replace(/[^0-9]/g, ""));
          const prefix = target.includes("+") ? "+" : "";
          const suffix = isPercent ? "%" : "";
          let current = 0;
          const step = Math.ceil(num / 40);
          const interval = setInterval(() => {
            current += step;
            if (current >= num) {
              current = num;
              clearInterval(interval);
            }
            el.textContent = prefix + current + suffix;
          }, 40);
        });
      },
    });

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] flex items-center overflow-hidden bg-industrial"
    >
      {/* Particle background */}
      <div className="absolute inset-0">
        <ParticleCanvas />
      </div>

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-bg-deep/95 via-bg-deep/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-bg-deep/80 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: Text */}
        <div className="space-y-7" id="heroText">
          {/* Eyebrow */}
          <div
            id="heroEyebrow"
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-orange/25 bg-brand-orange/8 backdrop-blur-sm"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-pulse" />
            <DecryptedText
              text="Direct Manufacturer, China"
              className="text-xs font-mono text-brand-orange tracking-wider uppercase"
            />
          </div>

          {/* Headline */}
          <h1
            id="heroHeadline"
            className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.08] tracking-tight"
          >
            Heavy-Duty{" "}
            <span className="text-gradient-orange">Slurry Pumps</span>
            <br />
            &amp; Chrome Iron Parts
          </h1>

          {/* Subtitle */}
          <p
            id="heroSub"
            className="text-base sm:text-lg text-text-secondary max-w-lg leading-relaxed"
          >
            Warman AH/HH/G series equivalents with{" "}
            <strong className="text-text-primary">100% interchangeability</strong>.
            Direct factory pricing. ISO 9001 certified. Shipped to{" "}
            <strong className="text-brand-orange">63+ countries</strong>.
          </p>

          {/* CTAs */}
          <div id="heroActions" className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-sm rounded-md transition-all duration-200 shadow-[0_0_20px_rgba(232,92,26,0.3)] hover:shadow-[0_0_30px_rgba(232,92,26,0.45)] hover:-translate-y-0.5"
            >
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Request Quote
            </Link>

            <Link
              href="/resources"
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-border-default hover:border-border-strong text-text-secondary hover:text-text-primary font-semibold text-sm rounded-md transition-all duration-200 hover:bg-bg-elevated/50"
            >
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path d="M12 10v6m0 0l-3-3m3 3l3-3M3 17v3a1 1 0 001 1h16a1 1 0 001-1v-3M8 11V7a4 4 0 118 0v4" />
              </svg>
              Download Catalog PDF
            </Link>
          </div>

          {/* Stats row */}
          <div
            id="heroStats"
            className="grid grid-cols-4 gap-4 pt-4 border-t border-border-subtle/60"
          >
            {[
              { value: "280+", label: "Models" },
              { value: "63", label: "Countries" },
              { value: "27%", label: "Cr Content" },
              { value: "15d", label: "Lead Time" },
            ].map((stat) => (
              <div key={stat.label}>
                <div
                  className="text-lg sm:text-xl font-bold text-text-primary tabular-nums"
                  data-count-target={stat.value}
                  data-suffix=""
                >
                  {stat.value}
                </div>
                <div className="text-[10px] text-text-muted font-mono uppercase tracking-wider mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Pump Visual (SVG) */}
        <div
          id="heroPumpVisual"
          className="hidden lg:flex justify-center items-center relative"
        >
          <div className="relative w-full max-w-md aspect-square">
            {/* MagnetLines container */}
            <div id="mlContainer" className="absolute inset-0 grid grid-rows-8 grid-cols-10 gap-1 opacity-20 pointer-events-none">
              {/* Lines rendered via JS */}
            </div>

            {/* Pump SVG silhouette */}
            <svg viewBox="0 0 300 300" className="w-full h-full drop-shadow-2xl" style={{ filter: "drop-shadow(0 0 40px rgba(232,92,26,0.15))" }}>
              {/* Pump body outline */}
              <defs>
                <linearGradient id="pumpGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#e85c1a" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#e85c1a" stopOpacity="0.3" />
                </linearGradient>
              </defs>
              {/* Volute casing */}
              <ellipse cx="150" cy="155" rx="100" ry="80" fill="none" stroke="url(#pumpGrad)" strokeWidth="2" opacity="0.6" />
              <ellipse cx="150" cy="155" rx="75" ry="58" fill="none" stroke="#e85c1a" strokeWidth="1.5" opacity="0.35" />
              {/* Impeller center */}
              <circle cx="150" cy="155" r="28" fill="#e85c1a" fillOpacity="0.12" stroke="#e85c1a" strokeWidth="1.5" />
              <circle cx="150" cy="155" r="18" fill="#e85c1a" fillOpacity="0.2" />
              {/* Impeller vanes */}
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                <line key={angle} x1="150" y1="155" x2={150 + Math.cos((angle * Math.PI) / 180) * 28} y2={155 + Math.sin((angle * Math.PI) / 180) * 28} stroke="#e85c1a" strokeWidth="1" opacity="0.5" />
              ))}
              {/* Inlet pipe */}
              <rect x="135" y="30" width="30" height="70" rx="4" fill="none" stroke="#1a8fe8" strokeWidth="2" opacity="0.5" />
              {/* Outlet pipe */}
              <rect x="230" y="140" width="50" height="30" rx="4" fill="none" stroke="#1a8fe8" strokeWidth="2" opacity="0.5" />
              {/* Frame base */}
              <line x1="70" y1="240" x2="230" y2="240" stroke="#4d6070" strokeWidth="1.5" opacity="0.4" />
              <line x1="90" y1="250" x2="210" y2="250" stroke="#4d6070" strokeWidth="1" opacity="0.25" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
