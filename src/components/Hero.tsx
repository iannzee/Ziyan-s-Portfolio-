"use client";

import { useState } from "react";
import { CONTACT, SUMMARY, TELEMETRY_STRIP } from "@/lib/data";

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

  return (
    <section id="console" className="relative overflow-hidden border-b border-gunmetal">
      {/* Faint static 1px architectural grid */}
      <div className="grid-architectural pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-16 sm:px-6 sm:pb-20 sm:pt-24">
        <p className="mb-4 font-mono text-[11px] tracking-[0.2em] text-muted">
          HYDERABAD, INDIA · OPEN TO ML/AI INTERNSHIPS
        </p>

        <h1 className="text-4xl font-semibold tracking-tight text-primary sm:text-6xl">
          Ziyan Patel
        </h1>
        <p className="mt-3 font-mono text-sm tracking-wide text-secondary sm:text-base">
          {CONTACT.role}
        </p>

        <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3 py-1 font-mono text-xs text-emerald-200">
          <span className="h-2 w-2 rounded-full bg-emerald-300" aria-hidden="true" />
          {CONTACT.availability}
        </p>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-secondary">
          {SUMMARY}
        </p>

        {/* Action buttons */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={CONTACT.resumePath}
            download
            className="shine inline-flex items-center gap-2 rounded-md border border-accent/60 bg-accent-dim px-4 py-2.5 text-sm font-medium text-primary transition-colors hover:border-accent hover:bg-accent/20"
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M8 1v10m0 0l-3.5-3.5M8 11l3.5-3.5M2 14h12" />
            </svg>
            Download CV
          </a>
          <a
            href={CONTACT.github}
            target="_blank"
            rel="noopener noreferrer"
              className="shine inline-flex items-center gap-2 rounded-md border border-gunmetal bg-surface px-4 py-2.5 text-sm text-secondary transition-colors hover:border-gunmetal-bright hover:text-primary"
          >
            GitHub
          </a>
          <a
            href="https://ml-ai-visualized.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="shine inline-flex items-center gap-2 rounded-md border border-sky-300/50 bg-sky-300/10 px-4 py-2.5 text-sm font-medium text-primary transition-colors hover:border-sky-200"
          >
            ▶ Live: KnightLearn AI
          </a>
          {CONTACT.linkedin ? (
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="shine inline-flex items-center gap-2 rounded-md border border-gunmetal bg-surface px-4 py-2.5 text-sm text-secondary transition-colors hover:border-gunmetal-bright hover:text-primary"
            >
              LinkedIn
            </a>
          ) : null}
          <button
            onClick={copyEmail}
            aria-live="polite"
            className="shine inline-flex items-center gap-2 rounded-md border border-gunmetal bg-surface px-4 py-2.5 font-mono text-sm text-secondary transition-colors hover:border-gunmetal-bright hover:text-primary"
          >
            {copied ? (
              <span className="text-accent">EMAIL COPIED</span>
            ) : (
              <>
                <span className="text-muted">&gt;_</span> Copy Email
              </>
            )}
          </button>
        </div>

        {/* 3-cell telemetry strip */}
        <dl className="mt-12 grid grid-cols-1 overflow-hidden rounded-md border border-gunmetal bg-surface/80 sm:grid-cols-3">
          {TELEMETRY_STRIP.map((cell, i) => (
            <div
              key={cell.value}
              className={`shine panel-edge px-5 py-4 ${i < TELEMETRY_STRIP.length - 1 ? "border-b border-gunmetal sm:border-b-0 sm:border-r" : ""}`}
              style={{ "--shine-delay": `${i * 1.4}s` } as React.CSSProperties}
            >
              <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
                {cell.label}
              </dt>
              <dd className="mt-1.5 font-mono text-sm text-primary">{cell.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
