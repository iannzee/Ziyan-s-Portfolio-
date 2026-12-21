"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import ZenCharacter from "./ZenCharacter";

const KEY = "zen-intro-seen";

/** Landing intro: character welcomes, Enter / Skip, remembered for the session. */
export default function IntroGate() {
  const [state, setState] = useState<"open" | "leaving" | "gone">("open");
  const enterRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    try { sessionStorage.setItem(KEY, "1"); } catch {}
    document.documentElement.dataset.introSeen = "1";
    window.dispatchEvent(new Event("zen-entered"));
    setState("leaving");
    setTimeout(() => setState("gone"), 650);
  }, []);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(KEY) === "1"; } catch {}
    if (seen) { setState("gone"); return; }
    document.body.style.overflow = "hidden";
    enterRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [close]);

  useEffect(() => {
    if (state !== "open") document.body.style.overflow = "";
  }, [state]);

  if (state === "gone") return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Ziyan Patel's portfolio"
      className={`intro-gate ${state === "leaving" ? "intro-leaving" : ""}`}
    >
      <div className="paper-waves" aria-hidden="true" />
      <p className="vertical-jp intro-vertical" aria-hidden="true">学び続ける心</p>

      <div className="relative z-10 mx-auto flex min-h-dvh max-w-3xl flex-col items-center justify-center px-6 py-14 text-center">
        <svg className="enso enso-intro" viewBox="0 0 200 200" aria-hidden="true">
          <circle className="enso-ring" cx="100" cy="100" r="82" />
          <circle className="enso-ring enso-ring-soft" cx="100" cy="100" r="74" />
          <circle cx="178" cy="62" r="5" fill="#1c1a17" opacity="0.8" />
          <circle cx="34" cy="150" r="3" fill="#1c1a17" opacity="0.55" />
        </svg>

        <div className="intro-character">
          <ZenCharacter size={196} />
        </div>

        <div className="speech-bubble intro-bubble" role="status">
          <p className="font-display text-lg text-primary sm:text-xl">
            Welcome! I&apos;m Ziyan — let me show you around.
          </p>
          <p className="mt-1 text-sm text-secondary">
            Applied AI projects, proof you can check, and a calm path through it all.
          </p>
        </div>

        <p className="mt-8 font-mono text-[11px] tracking-[0.35em] text-muted">
          ZIYAN PATEL · HYDERABAD, INDIA
        </p>
        <h2 className="font-display mt-3 text-4xl font-light tracking-[0.08em] text-primary sm:text-5xl">
          APPLIED AI <span className="text-accent">·</span> ML ENGINEER
        </h2>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <button
            ref={enterRef}
            onClick={close}
            className="rounded-full bg-primary px-8 py-3.5 text-sm font-medium tracking-wide text-[#f6f1e7] shadow-lg transition hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            Enter portfolio →
          </button>
          <button
            onClick={close}
            className="rounded-full border border-gunmetal-bright bg-surface/70 px-6 py-3.5 text-sm text-secondary transition hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            Skip intro
          </button>
        </div>
        <p className="mt-5 font-mono text-[10px] tracking-[0.25em] text-muted">
          静けさの中に、美しさがある — BEAUTY IN STILLNESS
        </p>
      </div>
    </div>
  );
}
