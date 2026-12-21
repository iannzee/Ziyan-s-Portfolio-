"use client";

import { useEffect, useRef } from "react";

/* Original particle sphere: Fibonacci points, slow rotation, soft glow. */
export default function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, visible = true;
    const N = window.innerWidth < 640 ? 1400 : 3200;
    const pts: { x: number; y: number; z: number; c: string }[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    const cols = ["#38bdf8", "#818cf8", "#a78bfa", "#e879f9", "#f0abfc"];
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const t = golden * i;
      pts.push({ x: Math.cos(t) * r, y, z: Math.sin(t) * r, c: cols[Math.min(4, Math.floor(((y + 1) / 2) * 5))] });
    }
    const resize = () => {
      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(canvas);
    let angle = 0;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const cx = w * (w < 640 ? 0.72 : 0.78), cy = h * 0.46;
      const R = Math.min(w, h) * 0.34 * (1 + Math.sin(angle * 2) * 0.015);
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.15);
      glow.addColorStop(0, "rgba(56,130,246,0.35)");
      glow.addColorStop(0.5, "rgba(139,92,246,0.12)");
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(cx, cy, R * 1.15, 0, 7); ctx.fill();
      const cos = Math.cos(angle), sin = Math.sin(angle);
      for (const p of pts) {
        const x = p.x * cos - p.z * sin;
        const z = p.x * sin + p.z * cos;
        const depth = (z + 1) / 2;
        ctx.globalAlpha = 0.15 + depth * 0.85;
        ctx.fillStyle = p.c;
        const s = 0.6 + depth * 1.5;
        ctx.fillRect(cx + x * R, cy + p.y * R, s, s);
      }
      ctx.globalAlpha = 1;
      // sparse stars
      ctx.fillStyle = "#e7e5e4";
      for (let i = 0; i < 70; i++) {
        ctx.globalAlpha = 0.25 + ((i * 37) % 10) / 18;
        ctx.fillRect(((i * 173) % 100) / 100 * w, ((i * 311) % 100) / 100 * h, 1.2, 1.2);
      }
      ctx.globalAlpha = 1;
    };
    const loop = () => {
      if (visible) { angle += 0.0016; draw(); }
      raf = requestAnimationFrame(loop);
    };
    if (reduced) draw(); else loop();
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener("resize", resize); };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}
