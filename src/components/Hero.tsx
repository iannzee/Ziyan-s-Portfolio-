"use client";

import { useState } from "react";
import { CONTACT, SUMMARY, TELEMETRY_STRIP } from "@/lib/data";
import ZenCharacter from "./ZenCharacter";

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = CONTACT.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const btn =
    "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm transition focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent";

  return (
    <section id="top" className="relative overflow-hidden border-b border-gunmetal">
      <div className="paper-waves" aria-hidden="true" />
      <p className="vertical-jp absolute right-5 top-10 hidden text-sm lg:block" aria-hidden="true">
        学び続ける心
      </p>

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-20 pt-16 sm:px-6 sm:pt-24 lg:grid-cols-[1.25fr_1fr]">
        <div className="rise">
          <p className="mb-5 flex items-center gap-3 font-mono text-[11px] tracking-[0.35em] text-muted">
            <span className="seal h-7 w-7 text-[13px]" aria-hidden="true">心</span>
            HYDERABAD, INDIA · OPEN TO ML/AI INTERNSHIPS
          </p>

          <h1 className="font-display max-w-2xl text-5xl font-light leading-[1.08] tracking-[0.02em] text-primary sm:text-7xl">
            Ziyan Patel,
            <br />
            <span className="grad-word">applied AI</span> engineer
          </h1>
          <p className="mt-4 font-mono text-sm tracking-wide text-secondary sm:text-base">
            {CONTACT.role}
          </p>

          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-gunmetal bg-surface/80 px-3.5 py-1.5 font-mono text-xs text-secondary">
            <span className="animate-status-pulse h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            {CONTACT.availability}
          </p>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-secondary">{SUMMARY}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={CONTACT.resumePath} download className={`${btn} bg-primary font-medium text-[#f6f1e7] shadow-md hover:bg-accent`}>
              ↓ Download CV
            </a>
            <a href="https://ml-ai-visualized.vercel.app/" target="_blank" rel="noopener noreferrer" className={`${btn} border border-accent/50 bg-accent-dim font-medium text-primary hover:border-accent`}>
              ▶ Live: KnightLearn AI
            </a>
            <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className={`${btn} border border-gunmetal bg-surface text-secondary hover:border-gunmetal-bright hover:text-primary`}>
              GitHub
            </a>
            {CONTACT.linkedin ? (
              <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className={`${btn} border border-gunmetal bg-surface text-secondary hover:border-gunmetal-bright hover:text-primary`}>
                LinkedIn
              </a>
            ) : null}
            <button onClick={copyEmail} aria-live="polite" className={`${btn} border border-gunmetal bg-surface font-mono text-secondary hover:border-gunmetal-bright hover:text-primary`}>
              {copied ? <span className="text-accent">EMAIL COPIED ✓</span> : "Copy Email"}
            </button>
          </div>

          {/* Proof Cards (Master pick B): live products, honest numbers */}
          <div className="mt-12">
            <p className="font-mono text-[11px] tracking-[0.35em] text-muted">PROOF, NOT CLAIMS</p>
            <h2 className="font-display mt-2 text-3xl font-light text-primary sm:text-4xl">Live products. Honest numbers.</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <a href="https://ml-ai-visualized.vercel.app/" target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-gunmetal bg-surface/90 p-5 shadow-sm transition duration-200 ease-out hover:-translate-y-0.5 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent">
                <span className="font-display text-xl text-primary">KnightLearn AI</span>
                <span className="mt-2 block text-sm leading-relaxed text-secondary">216 lessons · 14 phases · 134 resources</span>
              </a>
              <a href="https://github.com/iannzee/BIS-Sahayta" target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-gunmetal bg-surface/90 p-5 shadow-sm transition duration-200 ease-out hover:-translate-y-0.5 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent">
                <span className="font-display text-xl text-primary">BIS Sahayta</span>
                <span className="mt-2 block text-sm leading-relaxed text-secondary">RAG with source citations</span>
              </a>
              <a href="#projects" className="rounded-2xl border border-gunmetal bg-surface/90 p-5 shadow-sm transition duration-200 ease-out hover:-translate-y-0.5 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent">
                <span className="font-display text-xl text-primary">Zex</span>
                <span className="mt-2 block text-sm leading-relaxed text-secondary">Local Jarvis-like assistant</span>
              </a>
            </div>
            <a href="#projects" className={`${btn} mt-5 bg-primary font-medium text-[#f6f1e7] shadow-md transition duration-200 ease-out hover:bg-accent active:scale-[0.97]`}>See projects</a>
          </div>

          <dl className="mt-12 grid grid-cols-1 overflow-hidden rounded-2xl border border-gunmetal bg-surface/85 shadow-sm sm:grid-cols-3">
            {TELEMETRY_STRIP.map((cell, i) => (
              <div key={cell.value} className={`px-5 py-4 ${i < TELEMETRY_STRIP.length - 1 ? "border-b border-gunmetal sm:border-b-0 sm:border-r" : ""}`}>
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{cell.label}</dt>
                <dd className="font-display mt-1.5 text-lg text-primary">{cell.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Enso + welcoming character */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none" aria-hidden="false">
          <svg className="enso enso-draw enso-breathe mx-auto w-full max-w-[430px]" viewBox="0 0 200 200" aria-hidden="true">
            <circle className="enso-ring" cx="100" cy="100" r="82" />
            <circle className="enso-ring enso-ring-soft" cx="100" cy="100" r="73" />
            <circle cx="180" cy="58" r="5" fill="#1c1a17" opacity="0.8" />
            <circle cx="30" cy="152" r="3" fill="#1c1a17" opacity="0.5" />
            <circle cx="168" cy="160" r="2.4" fill="#b7372a" opacity="0.75" />
          </svg>
          <div className="absolute inset-0 flex items-end justify-center pb-2">
            <ZenCharacter size={232} />
          </div>
          <div className="speech-bubble hero-bubble absolute -left-1 top-2 max-w-[230px] sm:left-2" role="status">
            <p className="font-display text-[15px] leading-snug text-primary">
              Welcome! Let me guide you through my work. ↓
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
