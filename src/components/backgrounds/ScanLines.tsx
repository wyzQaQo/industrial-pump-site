"use client";

import { useEffect, useRef } from "react";

interface ScanLinesProps {
  lineColor?: string;
  glowColor?: string;
  lineCount?: number;
  speed?: number;
  className?: string;
}

export function ScanLines({
  lineColor = "rgba(26,143,232,0.06)",
  glowColor = "rgba(26,143,232,0.12)",
  lineCount = 8,
  speed = 0.3,
  className = "",
}: ScanLinesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);
  const sizeRef = useRef({ w: 0, h: 0 });
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const parent = canvas.parentElement!;

    function resize() {
      const rect = parent.getBoundingClientRect();
      canvas!.width = rect.width;
      canvas!.height = rect.height;
      sizeRef.current = { w: rect.width, h: rect.height };
    }

    function draw(t: number) {
      const { w, h } = sizeRef.current;
      const dt = (t - (timeRef.current || t)) * 0.001;
      timeRef.current = t;

      ctx!.clearRect(0, 0, w, h);

      const baseSpacing = h / lineCount;
      const time = t * 0.001 * speed;

      for (let i = 0; i < lineCount; i++) {
        const y = ((baseSpacing * i + time * 40) % h + h) % h;
        const opacity = 0.5 + Math.sin(time * 2 + i * 1.2) * 0.5;

        // Glow line
        const gradient = ctx!.createLinearGradient(0, y - 20, 0, y + 20);
        gradient.addColorStop(0, "transparent");
        gradient.addColorStop(0.3, glowColor.replace("0.12", String(opacity * 0.12)));
        gradient.addColorStop(0.5, glowColor.replace("0.12", String(opacity * 0.15)));
        gradient.addColorStop(0.7, glowColor.replace("0.12", String(opacity * 0.12)));
        gradient.addColorStop(1, "transparent");

        ctx!.fillStyle = gradient;
        ctx!.fillRect(0, y - 20, w, 40);

        // Sharp line
        ctx!.strokeStyle = lineColor.replace("0.06", String(opacity * 0.06));
        ctx!.lineWidth = 1;
        ctx!.beginPath();
        ctx!.moveTo(0, y);
        ctx!.lineTo(w, y);
        ctx!.stroke();
      }

      // Vertical scan bar
      const scanX = ((Math.sin(time * 0.7) + 1) / 2) * w;
      const scanGrad = ctx!.createLinearGradient(scanX - 60, 0, scanX + 60, 0);
      scanGrad.addColorStop(0, "transparent");
      scanGrad.addColorStop(0.5, "rgba(26,143,232,0.05)");
      scanGrad.addColorStop(1, "transparent");
      ctx!.fillStyle = scanGrad;
      ctx!.fillRect(scanX - 60, 0, 120, h);

      rafRef.current = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    rafRef.current = requestAnimationFrame(draw);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [lineColor, glowColor, lineCount, speed]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full ${className}`}
      style={{ zIndex: 0 }}
    />
  );
}
