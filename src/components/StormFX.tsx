"use client";

import { useEffect, useRef } from "react";

/*
 * Storm FX layer: angled rain, occasional forked lightning with a
 * scene-wide flash, low ground smoke, and a shockwave ring on click.
 * Pure canvas, skipped entirely under prefers-reduced-motion.
 */
export default function StormFX() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    /* Angled rain streaks */
    const RAIN = Array.from({ length: 90 }, () => ({
      x: Math.random(),
      y: Math.random(),
      len: 12 + Math.random() * 18,
      speed: 420 + Math.random() * 340,
      drift: 50 + Math.random() * 40,
      o: 0.05 + Math.random() * 0.12,
    }));

    /* Slow ground smoke wisps */
    const SMOKE = Array.from({ length: 7 }, () => ({
      x: 0.15 + Math.random() * 0.7,
      y: 1 + Math.random() * 0.2,
      r: 70 + Math.random() * 90,
      speed: 9 + Math.random() * 12,
      drift: (Math.random() - 0.5) * 24,
      o: 0.025 + Math.random() * 0.03,
    }));

    type Bolt = { pts: [number, number][]; life: number; max: number };
    let bolts: Bolt[] = [];
    let flash = 0;
    let nextBolt = 2.5 + Math.random() * 4;

    type Wave = { x: number; y: number; r: number; life: number };
    let waves: Wave[] = [];

    const onPointerDown = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      waves.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        r: 0,
        life: 1,
      });
    };
    window.addEventListener("pointerdown", onPointerDown);

    const spawnBolt = () => {
      const pts: [number, number][] = [];
      let x = w * (0.15 + Math.random() * 0.7);
      let y = -20;
      const yEnd = h * (0.35 + Math.random() * 0.3);
      pts.push([x, y]);
      while (y < yEnd) {
        y += 14 + Math.random() * 26;
        x += (Math.random() - 0.5) * 72;
        pts.push([x, y]);
      }
      bolts.push({ pts, life: 1, max: 0.26 + Math.random() * 0.2 });
      flash = Math.min(1, flash + 0.55);
    };

    let raf = 0;
    let last = performance.now();

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, w, h);

      /* Rain */
      ctx.lineWidth = 1;
      for (const d of RAIN) {
        d.y += (d.speed * dt) / h;
        d.x += (d.drift * dt) / w;
        if (d.y > 1.05) {
          d.y = -0.06;
          d.x = Math.random();
        }
        if (d.x > 1.03) d.x = -0.03;
        const x = d.x * w;
        const y = d.y * h;
        const k = d.len / d.speed;
        ctx.strokeStyle = `rgba(203,213,225,${d.o})`;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x - d.drift * k, y - d.len);
        ctx.stroke();
      }

      /* Lightning */
      nextBolt -= dt;
      if (nextBolt <= 0) {
        spawnBolt();
        if (Math.random() < 0.35) nextBolt = 0.12;
        else nextBolt = 4 + Math.random() * 6;
      }
      bolts = bolts.filter((b) => (b.life -= dt / b.max) > 0);
      for (const b of bolts) {
        ctx.strokeStyle = `rgba(226,232,240,${0.75 * b.life})`;
        ctx.lineWidth = 1.6;
        ctx.shadowColor = "rgba(226,232,240,0.8)";
        ctx.shadowBlur = 14;
        ctx.beginPath();
        b.pts.forEach(([px, py], i) =>
          i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)
        );
        ctx.stroke();
        ctx.shadowBlur = 0;
      }

      /* Scene flash */
      if (flash > 0.004) {
        ctx.fillStyle = `rgba(226,232,240,${flash * 0.07})`;
        ctx.fillRect(0, 0, w, h);
        flash *= Math.pow(0.015, dt);
      } else {
        flash = 0;
      }

      /* Click shockwaves */
      waves = waves.filter((wv) => (wv.life -= dt * 1.4) > 0);
      for (const wv of waves) {
        wv.r += 850 * dt;
        ctx.strokeStyle = `rgba(203,213,225,${0.4 * wv.life})`;
        ctx.lineWidth = 2.5 * wv.life + 0.5;
        ctx.beginPath();
        ctx.arc(wv.x, wv.y, wv.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      /* Ground smoke */
      for (const s of SMOKE) {
        s.y -= (s.speed * dt) / h;
        s.x += (s.drift * dt) / w;
        if (s.y < -0.15) {
          s.y = 1.1;
          s.x = 0.15 + Math.random() * 0.7;
        }
        const g = ctx.createRadialGradient(
          s.x * w,
          s.y * h,
          0,
          s.x * w,
          s.y * h,
          s.r
        );
        g.addColorStop(0, `rgba(148,163,184,${s.o})`);
        g.addColorStop(1, "rgba(148,163,184,0)");
        ctx.fillStyle = g;
        ctx.fillRect(s.x * w - s.r, s.y * h - s.r, s.r * 2, s.r * 2);
      }

      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="storm-fx pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
