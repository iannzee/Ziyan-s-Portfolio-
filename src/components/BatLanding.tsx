"use client";

import { useEffect, useRef } from "react";
import { CONTACT } from "@/lib/data";
import StormFX from "./StormFX";

/*
 * Dark Knight emblem silhouette, hand-drawn, symmetric about x=300
 * in a 600x340 viewBox. Wide flat wings with sharp upswept tips,
 * small pointed ears with a rounded valley between them, one
 * downward point per wing on the trailing edge, and a long
 * central tail.
 */
const BAT_PATH =
  "M25 105 C60 118 140 124 250 122 L283 94 L292 116 " +
  "Q300 126 308 116 L317 94 L350 122 C460 124 540 118 575 105 " +
  "Q550 165 470 190 Q442 158 405 172 " +
  "C385 200 330 228 300 272 " +
  "C270 228 215 200 195 172 " +
  "Q158 158 130 190 Q50 165 25 105 Z";

/* Thin brushed-metal streaks, clipped to the emblem face */
const BRUSH_STROKES = [
  "M40 130 L560 118",
  "M70 150 L530 142",
  "M110 168 L500 160",
  "M150 184 L470 176",
  "M90 118 L540 104",
  "M200 132 L430 128",
];

const EXTRUDE_LAYERS = 11;
const LAYER_DEPTH = 6; // px between layers along Z

/* Extrusion side colors, dark pewter fading toward the back of the stack */
const LAYER_FILLS = [
  "url(#bat-face)",
  "#4b5563",
  "#464f59",
  "#404855",
  "#3a4150",
  "#343a48",
  "#2e3340",
  "#282d38",
  "#222730",
  "#1d212a",
  "#191d25",
];

function BatLogo() {
  return (
    <div
      className="bat-sway relative"
      style={{
        width: "min(72vw, 440px)",
        aspectRatio: "600 / 340",
        transformStyle: "preserve-3d",
      }}
    >
      {/* Back-to-front extrusion layers, each its own SVG so translateZ applies */}
      {Array.from({ length: EXTRUDE_LAYERS }).map((_, idx) => {
        const layer = EXTRUDE_LAYERS - 1 - idx; // render backmost first
        const isFace = layer === 0;
        return (
          <svg
            key={layer}
            viewBox="0 0 600 340"
            className="absolute inset-0 h-full w-full"
            aria-hidden="true"
            style={{
              transform: `translateZ(${(-layer * LAYER_DEPTH).toFixed(1)}px)`,
              filter: isFace
                ? "drop-shadow(0 0 18px rgba(226,232,240,0.4))"
                : undefined,
            }}
          >
            {isFace && (
              <defs>
                <linearGradient id="bat-face" x1="0.5" y1="0" x2="0.5" y2="1">
                  <stop offset="0%" stopColor="#f8fafc" />
                  <stop offset="45%" stopColor="#cbd5e1" />
                  <stop offset="80%" stopColor="#94a3b8" />
                  <stop offset="100%" stopColor="#64748b" />
                </linearGradient>
                <clipPath id="bat-clip">
                  <path d={BAT_PATH} />
                </clipPath>
                <linearGradient id="bat-sheen" x1="0" y1="0" x2="1" y2="0.35">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                  <stop offset="50%" stopColor="#ffffff" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </linearGradient>
              </defs>
            )}
            <path d={BAT_PATH} fill={LAYER_FILLS[layer]} />
            {isFace && (
              <>
                <g
                  clipPath="url(#bat-clip)"
                  stroke="#ffffff"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  {BRUSH_STROKES.map((d, i) => (
                    <path
                      key={d}
                      d={d}
                      strokeWidth={i % 2 === 0 ? 1.5 : 1}
                      opacity={i % 2 === 0 ? 0.16 : 0.09}
                    />
                  ))}
                </g>
                {/* Moving light glint across the metal */}
                <g clipPath="url(#bat-clip)" aria-hidden="true">
                  <rect
                    className="sheen-sweep"
                    x="-160"
                    y="-40"
                    width="200"
                    height="420"
                    fill="url(#bat-sheen)"
                  />
                </g>
                {/* Crisp metallic rim on the front face */}
                <path
                  d={BAT_PATH}
                  fill="none"
                  stroke="#f1f5f9"
                  strokeOpacity="0.35"
                  strokeWidth="1.5"
                />
              </>
            )}
          </svg>
        );
      })}
    </div>
  );
}

/* Mirrored ghost of the front face, used as a floor reflection */
function BatReflection() {
  return (
    <div
      className="bat-reflection pointer-events-none absolute left-1/2 top-full -translate-x-1/2"
      style={{ width: "min(72vw, 440px)", aspectRatio: "600 / 340" }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 600 340" className="h-full w-full">
        <path d={BAT_PATH} fill="url(#bat-face)" />
      </svg>
    </div>
  );
}

/* Deterministic "dust motes" drifting upward (no Math.random: SSR-safe) */
const MOTES = Array.from({ length: 16 }, (_, i) => ({
  left: ((i * 61 + 13) % 100) + (i % 3),
  size: 2 + ((i * 7) % 4),
  duration: 9 + ((i * 5) % 11),
  delay: -((i * 3.7) % 14),
  drift: ((i % 5) - 2) * 18,
}));

export default function BatLanding() {
  const tiltRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  useEffect(() => {
    const section = tiltRef.current?.closest("section");
    if (!section || !tiltRef.current) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    let frame = 0;
    const onMove = (e: MouseEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const rect = section.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        // While the emblem is grabbed, the drag handler owns rotation
        if (draggingRef.current) return;
        const el = tiltRef.current;
        if (!el) return;
        el.style.setProperty("--ry", `${(nx * 16).toFixed(2)}deg`);
        el.style.setProperty("--rx", `${(-ny * 11).toFixed(2)}deg`);
        // Parallax drift for background layers (halo, grid)
        section.style.setProperty("--px", nx.toFixed(3));
        section.style.setProperty("--py", ny.toFixed(3));
      });
    };

    /* Grab-and-drag rotation of the 3D emblem */
    let startX = 0;
    let startY = 0;
    let baseRy = 0;
    let baseRx = 0;

    const readRot = (el: HTMLElement) => ({
      ry: parseFloat(el.style.getPropertyValue("--ry")) || 0,
      rx: parseFloat(el.style.getPropertyValue("--rx")) || 0,
    });

    const onDragStart = (e: PointerEvent) => {
      const el = tiltRef.current;
      if (!el || e.button !== 0) return;
      draggingRef.current = true;
      el.classList.add("dragging");
      const rot = readRot(el);
      baseRy = rot.ry;
      baseRx = rot.rx;
      startX = e.clientX;
      startY = e.clientY;
    };

    const onDragMove = (e: PointerEvent) => {
      const el = tiltRef.current;
      if (!draggingRef.current || !el) return;
      const ry = Math.max(
        -60,
        Math.min(60, baseRy + (e.clientX - startX) * 0.3)
      );
      const rx = Math.max(
        -40,
        Math.min(40, baseRx - (e.clientY - startY) * 0.25)
      );
      el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
      el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
    };

    const onDragEnd = () => {
      const el = tiltRef.current;
      draggingRef.current = false;
      el?.classList.remove("dragging");
    };

    section.addEventListener("mousemove", onMove);
    section.addEventListener("pointerdown", onDragStart);
    window.addEventListener("pointermove", onDragMove);
    window.addEventListener("pointerup", onDragEnd);
    return () => {
      section.removeEventListener("mousemove", onMove);
      section.removeEventListener("pointerdown", onDragStart);
      window.removeEventListener("pointermove", onDragMove);
      window.removeEventListener("pointerup", onDragEnd);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const scrollToConsole = () => {
    document
      .getElementById("console")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="bat-scene relative flex min-h-screen flex-col items-center justify-center overflow-hidden border-b border-gunmetal">
      {/* Sky spotlight falling from above */}
      <div className="sky-beam pointer-events-none absolute inset-x-0 top-0 h-[85%]" aria-hidden="true" />

      {/* Faint architectural grid backdrop */}
      <div className="grid-architectural pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      {/* Grunge wall texture + corner vignette */}
      <div className="grunge-texture pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="scene-vignette pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Breathing halo behind the emblem, drifts against the mouse */}
      <div
        className="bat-halo pointer-events-none absolute left-1/2 top-1/2 h-[70vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2"
        aria-hidden="true"
      />

      {/* Drifting dust motes */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {MOTES.map((m, i) => (
          <span
            key={i}
            className="bat-mote absolute rounded-full bg-accent/40"
            style={{
              left: `${Math.min(m.left, 98)}%`,
              width: m.size,
              height: m.size,
              animationDuration: `${m.duration}s`,
              animationDelay: `${m.delay}s`,
              ["--mote-drift" as string]: `${m.drift}px`,
            }}
          />
        ))}
      </div>

      {/* Boot readout, top of the screen */}
      <p className="bat-boot absolute left-4 top-5 font-mono text-[10px] tracking-[0.25em] text-muted sm:left-6 sm:top-6 sm:text-[11px]">
        GOTHAM NODE 0x2F // BATCOMPUTER ONLINE // ACCESS GRANTED
      </p>

      {/* 3D stage */}
      <div ref={tiltRef} className="bat-tilt relative flex flex-col items-center px-4">
        <div className="bat-float relative">
          <BatLogo />
          <BatReflection />
        </div>

        <h1 className="bat-title mt-10 text-center font-mono text-3xl font-semibold tracking-[0.3em] text-primary sm:text-5xl">
          ZIYAN PATEL
        </h1>
        <p className="bat-title mt-4 text-center font-mono text-[11px] tracking-[0.35em] text-accent sm:text-sm">
          {CONTACT.role.toUpperCase()} — GOTHAM DIVISION
        </p>

        <button
          onClick={scrollToConsole}
          className="shine mt-10 inline-flex items-center gap-3 rounded-md border border-accent/60 bg-accent-dim px-6 py-3 font-mono text-xs tracking-[0.2em] text-primary transition-colors hover:border-accent hover:bg-accent/20"
        >
          &gt;_ ENTER THE CONSOLE
        </button>
      </div>

      {/* Storm layer: rain, lightning, smoke, click shockwaves */}
      <StormFX />

      {/* Scroll cue */}
      <button
        onClick={scrollToConsole}
        aria-label="Scroll to content"
        className="bat-chevron absolute bottom-6 left-1/2 -translate-x-1/2 p-2 text-muted transition-colors hover:text-accent"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M4 9l8 8 8-8" />
        </svg>
      </button>
    </section>
  );
}
