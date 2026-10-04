"use client";

import { useEffect, useRef } from "react";

interface GridMotionProps {
  gridColor?: string;
  gridSize?: number;
  lineWidth?: number;
  speed?: number;
  distortionAmount?: number;
  className?: string;
}

export function GridMotion({
  gridColor = "rgba(232,92,26,0.05)",
  gridSize = 40,
  lineWidth = 1,
  speed = 0.3,
  distortionAmount = 6,
  className = "",
}: GridMotionProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, tx: -1000, ty: -1000 });
  const rafRef = useRef<number | null>(null);
  const sizeRef = useRef({ w: 0, h: 0, offsetX: 0, offsetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      const parent = canvas!.parentElement!;
      const rect = parent.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      canvas!.style.width = `${w}px`;
      canvas!.style.height = `${h}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      sizeRef.current = { w, h, offsetX: rect.left + window.scrollX, offsetY: rect.top + window.scrollY };
    }

    function onMouseMove(e: MouseEvent) {
      const s = sizeRef.current;
      mouseRef.current.tx = e.pageX - s.offsetX;
      mouseRef.current.ty = e.pageY - s.offsetY;
    }

    function draw(t: number) {
      const { w, h } = sizeRef.current;
      const m = mouseRef.current;

      // Smooth mouse
      m.x += (m.tx - m.x) * 0.06;
      m.y += (m.ty - m.y) * 0.06;

      ctx!.clearRect(0, 0, w, h);
      ctx!.strokeStyle = gridColor;
      ctx!.lineWidth = lineWidth;

      const cols = Math.ceil(w / gridSize) + 2;
      const rows = Math.ceil(h / gridSize) + 2;
      const time = t * 0.001 * speed;
      const centerX = w / 2;
      const centerY = h / 2;

      // Vertical lines
      ctx!.beginPath();
      for (let i = 0; i <= cols; i++) {
        const baseX = i * gridSize - (gridSize * 2) + ((t * 0.02 * speed) % gridSize);
        for (let j = 0; j <= rows; j++) {
          const baseY = j * gridSize;

          // Distort based on mouse proximity
          const dx = baseX - m.x;
          const dy = baseY - m.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 200;
          const d = Math.max(0, 1 - dist / maxDist);

          const noiseX = Math.sin(baseX * 0.01 + time * 2) * Math.cos(baseY * 0.015 + time) * distortionAmount * 0.5;
          const mouseX = dx * d * d * 0.15;
          const mouseY = dy * d * d * 0.15;

          const x = baseX + noiseX + mouseX;
          const y = baseY + mouseY;

          if (i === 0 || (i === 1 && j === 0)) ctx!.moveTo(x, y);
          else ctx!.lineTo(x, y);
        }
      }
      ctx!.stroke();

      // Horizontal lines
      ctx!.beginPath();
      for (let j = 0; j <= rows; j++) {
        const baseY = j * gridSize - (gridSize * 2) + ((t * 0.015 * speed) % gridSize);
        for (let i = 0; i <= cols; i++) {
          const baseX = i * gridSize;

          const dx = baseX - m.x;
          const dy = baseY - m.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 200;
          const d = Math.max(0, 1 - dist / maxDist);

          const noiseY = Math.sin(baseY * 0.01 + time * 1.5) * Math.cos(baseX * 0.015 + time * 0.7) * distortionAmount * 0.5;
          const mouseX = dx * d * d * 0.15;
          const mouseY = dy * d * d * 0.15;

          const x = baseX + mouseX;
          const y = baseY + noiseY + mouseY;

          if (j === 0 || (j === 1 && i === 0)) ctx!.moveTo(x, y);
          else ctx!.lineTo(x, y);
        }
      }
      ctx!.stroke();

      rafRef.current = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    rafRef.current = requestAnimationFrame(draw);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, [gridColor, gridSize, lineWidth, speed, distortionAmount]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full ${className}`}
      style={{ zIndex: 0 }}
    />
  );
}
