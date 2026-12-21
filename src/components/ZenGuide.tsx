"use client";

import { useEffect, useState } from "react";
import ZenCharacter from "./ZenCharacter";

const STOPS = [
  { id: "top", label: "Welcome", text: "Welcome! I'm Ziyan. This is my applied AI portfolio — scroll, or let me guide you." },
  { id: "projects", label: "Projects", text: "These are my selected projects. Open any Architecture Drawer to see how each one works." },
  { id: "about", label: "About", text: "A little about me: final-year CSE in Hyderabad, open to ML/AI internships here or remote." },
  { id: "github", label: "GitHub", text: "My real GitHub streak — small steps every day. Consistency over noise." },
  { id: "skills", label: "Skills", text: "My skills, grouped honestly. No decorative metrics — only what I can defend." },
  { id: "experience", label: "Experience", text: "My experience and training so far, in order." },
  { id: "contact", label: "Contact", text: "That's the tour! Email me or download my CV — I'd love to talk." },
] as const;

/** Fixed guide character: bubble follows the section on screen, with a next/prev tour. */
export default function ZenGuide() {
  const [active, setActive] = useState(0);
  const [dismissed, setDismissed] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const start = () => {
      let gone = false;
      try { gone = sessionStorage.getItem("zen-guide-dismissed") === "1"; } catch {}
      setDismissed(gone);
      setReady(true);
    };
    let introSeen = false;
    try { introSeen = sessionStorage.getItem("zen-intro-seen") === "1"; } catch {}
    if (introSeen) start();
    window.addEventListener("zen-entered", start);
    return () => window.removeEventListener("zen-entered", start);
  }, []);

  useEffect(() => {
    if (!ready || dismissed) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const i = STOPS.findIndex((s) => s.id === e.target.id);
            if (i >= 0) setActive(i);
          }
        }
      },
      { rootMargin: "-38% 0px -52% 0px" }
    );
    STOPS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ready, dismissed]);

  if (!ready || dismissed) return null;

  const go = (i: number) => {
    const next = Math.min(STOPS.length - 1, Math.max(0, i));
    setActive(next);
    document.getElementById(STOPS[next].id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const dismiss = () => {
    try { sessionStorage.setItem("zen-guide-dismissed", "1"); } catch {}
    setDismissed(true);
  };

  const stop = STOPS[active];

  return (
    <aside aria-label="Portfolio guide" className="zen-guide">
      <div key={stop.id} className="speech-bubble guide-bubble" role="status" aria-live="polite">
        <p className="font-mono text-[9px] tracking-[0.3em] text-accent">
          {String(active + 1).padStart(2, "0")} / {String(STOPS.length).padStart(2, "0")} · {stop.label.toUpperCase()}
        </p>
        <p className="mt-1 text-[13px] leading-snug text-primary">{stop.text}</p>
        <div className="mt-2.5 flex items-center gap-1.5">
          <button
            onClick={() => go(active - 1)}
            disabled={active === 0}
            aria-label="Previous section"
            className="guide-btn disabled:opacity-35"
          >← Prev</button>
          <button
            onClick={() => go(active + 1)}
            disabled={active === STOPS.length - 1}
            aria-label="Next section"
            className="guide-btn guide-btn-primary disabled:opacity-35"
          >Next →</button>
          <button onClick={dismiss} aria-label="Dismiss guide" className="guide-btn ml-auto">
            ✕
          </button>
        </div>
        <div className="mt-2 flex gap-1" aria-hidden="true">
          {STOPS.map((s, i) => (
            <span key={s.id} className={`h-1 flex-1 rounded-full ${i <= active ? "bg-accent" : "bg-gunmetal"}`} />
          ))}
        </div>
      </div>
      <button
        onClick={() => go(active + 1)}
        aria-label="Guide character — go to next section"
        className="guide-character"
      >
        <ZenCharacter size={104} waving={active === 0} label="" />
      </button>
    </aside>
  );
}
