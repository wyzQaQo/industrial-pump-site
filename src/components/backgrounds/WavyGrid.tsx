"use client";

import { useEffect, useRef } from "react";

/* Simplex/Perlin noise implementation */
class Noise {
  grad3 = [
    { x: 1, y: 1, z: 0 }, { x: -1, y: 1, z: 0 }, { x: 1, y: -1, z: 0 }, { x: -1, y: -1, z: 0 },
    { x: 1, y: 0, z: 1 }, { x: -1, y: 0, z: 1 }, { x: 1, y: 0, z: -1 }, { x: -1, y: 0, z: -1 },
    { x: 0, y: 1, z: 1 }, { x: 0, y: -1, z: 1 }, { x: 0, y: 1, z: -1 }, { x: 0, y: -1, z: -1 },
  ];
  p = [151,160,137,91,90,15,131,13,201,95,96,53,194,233,7,225,140,36,103,30,69,142,8,99,37,240,21,10,23,190,6,148,247,120,234,75,0,26,197,62,94,252,219,203,117,35,11,32,57,177,33,88,237,149,56,87,174,20,125,136,171,168,68,175,74,165,71,134,139,48,27,166,77,146,158,231,83,111,229,122,60,211,133,230,220,105,92,41,55,46,245,40,244,102,143,54,65,25,63,161,1,216,80,73,209,76,132,187,208,89,18,169,200,196,135,130,116,188,159,86,164,100,109,198,173,186,3,64,52,217,226,250,124,123,5,202,38,147,118,126,255,82,85,212,207,206,59,227,47,16,58,17,182,189,28,42,223,183,170,213,119,248,152,2,44,154,163,70,221,153,101,155,167,43,172,9,129,22,39,253,19,98,108,110,79,113,224,232,178,185,112,104,218,246,97,228,251,34,242,193,238,210,144,12,191,179,162,241,81,51,145,235,249,14,239,107,49,192,214,31,181,199,106,157,184,84,204,176,115,121,50,45,127,4,150,254,138,236,205,93,222,114,67,29,24,72,243,141,128,195,78,66,215,61,156,180];
  perm = new Array(512);
  gradP = new Array(512);

  constructor(seed = Math.random()) {
    this.seed(seed);
  }

  seed(seed: number) {
    if (seed > 0 && seed < 1) seed *= 65536;
    seed = Math.floor(seed);
    if (seed < 256) seed |= seed << 8;
    for (let i = 0; i < 256; i++) {
      const v = i & 1 ? this.p[i] ^ (seed & 255) : this.p[i] ^ ((seed >> 8) & 255);
      this.perm[i] = this.perm[i + 256] = v;
      this.gradP[i] = this.gradP[i + 256] = this.grad3[v % 12];
    }
  }

  fade(t: number) { return t * t * t * (t * (t * 6 - 15) + 10); }
  lerp(a: number, b: number, t: number) { return (1 - t) * a + t * b; }

  dot3(g: { x: number; y: number; z: number }, x: number, y: number, z: number) {
    return g.x * x + g.y * y + g.z * z;
  }

  noise3(x: number, y: number, z: number): number {
    let X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z);
    x -= X; y -= Y; z -= Z;
    X &= 255; Y &= 255; Z &= 255;
    const n000 = this.dot3(this.gradP[X + this.perm[Y + this.perm[Z]]], x, y, z);
    const n100 = this.dot3(this.gradP[X + 1 + this.perm[Y + this.perm[Z]]], x - 1, y, z);
    const n010 = this.dot3(this.gradP[X + this.perm[Y + 1 + this.perm[Z]]], x, y - 1, z);
    const n110 = this.dot3(this.gradP[X + 1 + this.perm[Y + 1 + this.perm[Z]]], x - 1, y - 1, z);
    const n001 = this.dot3(this.gradP[X + this.perm[Y + this.perm[Z + 1]]], x, y, z - 1);
    const n101 = this.dot3(this.gradP[X + 1 + this.perm[Y + this.perm[Z + 1]]], x - 1, y, z - 1);
    const n011 = this.dot3(this.gradP[X + this.perm[Y + 1 + this.perm[Z + 1]]], x, y - 1, z - 1);
    const n111 = this.dot3(this.gradP[X + 1 + this.perm[Y + 1 + this.perm[Z + 1]]], x - 1, y - 1, z - 1);
    const u = this.fade(x), v = this.fade(y), w = this.fade(z);
    return this.lerp(
      this.lerp(this.lerp(n000, n100, u), this.lerp(n010, n110, u), v),
      this.lerp(this.lerp(n001, n101, u), this.lerp(n011, n111, u), v),
      w
    );
  }
}

interface Point {
  x: number; y: number;
  waveX: number; waveY: number;
  cursorX: number; cursorY: number;
  vx: number; vy: number;
}

interface WavesProps {
  lineColor?: string;
  xGap?: number;
  yGap?: number;
  waveAmpX?: number;
  waveAmpY?: number;
  speed?: number;
  friction?: number;
  className?: string;
}

export function WavyGrid({
  lineColor = "rgba(232,92,26,0.08)",
  xGap = 14,
  yGap = 36,
  waveAmpX = 28,
  waveAmpY = 14,
  speed = 0.008,
  friction = 0.925,
  className = "",
}: WavesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const linesRef = useRef<Point[][]>([]);
  const mouseRef = useRef({ x: -100, y: -100, sx: -100, sy: -100, v: 0, a: 0 });
  const noiseRef = useRef(new Noise(Math.random()));
  const rafRef = useRef<number | null>(null);
  const sizeRef = useRef({ w: 0, h: 0, left: 0, top: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const parent = canvas.parentElement!;

    function setSize() {
      const rect = parent.getBoundingClientRect();
      canvas!.width = rect.width;
      canvas!.height = rect.height;
      sizeRef.current = { w: rect.width, h: rect.height, left: rect.left, top: rect.top };
    }

    function buildLines() {
      const { w, h } = sizeRef.current;
      const oW = w + 200, oH = h + 30;
      const totalCols = Math.ceil(oW / xGap);
      const totalRows = Math.ceil(oH / yGap);
      const xStart = (w - xGap * totalCols) / 2;
      const yStart = (h - yGap * totalRows) / 2;
      const newLines: Point[][] = [];
      for (let i = 0; i <= totalCols; i++) {
        const pts: Point[] = [];
        for (let j = 0; j <= totalRows; j++) {
          pts.push({
            x: xStart + xGap * i,
            y: yStart + yGap * j,
            waveX: 0, waveY: 0,
            cursorX: 0, cursorY: 0,
            vx: 0, vy: 0,
          });
        }
        newLines.push(pts);
      }
      linesRef.current = newLines;
    }

    function onMouseMove(e: MouseEvent) {
      const s = sizeRef.current;
      mouseRef.current.x = e.clientX - s.left;
      mouseRef.current.y = e.clientY - s.top;
    }

    function draw(t: number) {
      const lines = linesRef.current;
      const m = mouseRef.current;
      const noise = noiseRef.current;

      // Mouse smoothing
      m.sx += (m.x - m.sx) * 0.1;
      m.sy += (m.y - m.sy) * 0.1;
      m.a = Math.atan2(m.y - m.sy, m.x - m.sx);
      m.v = Math.hypot(m.x - m.sx, m.y - m.sy);

      // Update points
      lines.forEach((pts) => {
        pts.forEach((p) => {
          const n = noise.noise3(
            (p.x + t * speed * 800) * 0.003,
            (p.y + t * speed * 600) * 0.002,
            t * speed * 0.5
          );
          p.waveX = Math.cos(n * 8) * waveAmpX;
          p.waveY = Math.sin(n * 8) * waveAmpY;

          const dx = p.x - m.sx;
          const dy = p.y - m.sy;
          const dist = Math.hypot(dx, dy);
          const l = Math.max(140, m.v * 2);
          if (dist < l) {
            const s = 1 - dist / l;
            const f = Math.cos(dist * 0.001) * s;
            p.vx += Math.cos(m.a) * f * l * m.v * 0.0005;
            p.vy += Math.sin(m.a) * f * l * m.v * 0.0005;
          }
          p.vx += (0 - p.cursorX) * 0.005;
          p.vy += (0 - p.cursorY) * 0.005;
          p.vx *= friction;
          p.vy *= friction;
          p.cursorX += p.vx * 2;
          p.cursorY += p.vy * 2;
          p.cursorX = Math.min(80, Math.max(-80, p.cursorX));
          p.cursorY = Math.min(80, Math.max(-80, p.cursorY));
        });
      });

      // Draw
      ctx!.clearRect(0, 0, sizeRef.current.w, sizeRef.current.h);
      ctx!.strokeStyle = lineColor;
      ctx!.lineWidth = 1;
      ctx!.beginPath();

      lines.forEach((pts) => {
        const first = { x: pts[0].x + pts[0].waveX, y: pts[0].y + pts[0].waveY };
        ctx!.moveTo(first.x, first.y);

        pts.forEach((p, i) => {
          const isLast = i === pts.length - 1;
          const cx = p.cursorX, cy = p.cursorY;
          const sx = p.x + p.waveX + (isLast ? 0 : cx);
          const sy = p.y + p.waveY + (isLast ? 0 : cy);
          ctx!.lineTo(sx, sy);
          if (isLast) {
            const next = pts[pts.length - 1];
            ctx!.moveTo(next.x + next.waveX + next.cursorX, next.y + next.waveY + next.cursorY);
          }
        });
      });
      ctx!.stroke();

      rafRef.current = requestAnimationFrame(draw);
    }

    setSize();
    buildLines();
    window.addEventListener("resize", () => { setSize(); buildLines(); });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    rafRef.current = requestAnimationFrame(draw);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", () => {});
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, [lineColor, xGap, yGap, waveAmpX, waveAmpY, speed, friction]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full ${className}`}
      style={{ zIndex: 0 }}
    />
  );
}
