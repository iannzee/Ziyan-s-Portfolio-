"use client";

import { useState } from "react";
import type { Project } from "@/lib/data";
import PipelineDiagram from "./PipelineDiagram";

const STATUS_DOT: Record<Project["status"], string> = {
  ONGOING: "bg-[#c98a2d] animate-status-pulse",
  LIVE: "bg-accent",
  COMPLETE: "bg-[#5b7a5e]",
};

export default function ModelCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerId = `drawer-${project.id}`;

  return (
    <article
      className="panel-edge rounded-2xl border border-gunmetal bg-surface transition-all duration-500 hover:-translate-y-1.5 hover:border-gunmetal-bright hover:shadow-[0_22px_44px_rgba(28,26,23,0.12)]"
      style={{ "--shine-delay": `${index * 1.1}s` } as React.CSSProperties}
    >
      {/* Project visual */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={project.image}
        alt={project.imageAlt}
        width={1200}
        height={630}
        loading="lazy"
        className="aspect-[1200/630] w-full rounded-t-2xl border-b border-gunmetal object-cover"
      />

      {/* Header */}
      <div className="flex flex-col gap-3 border-b border-gunmetal px-4 py-4 sm:flex-row sm:items-start sm:justify-between sm:px-5">
        <div className="flex min-w-0 items-start gap-3">
          <span className="mt-0.5 shrink-0 font-mono text-xs text-muted">
            {project.index}
          </span>
          <h3 className="text-base font-medium leading-snug text-primary sm:text-lg">
            {project.title}
          </h3>
        </div>
        <span className="badge-glow inline-flex w-fit shrink-0 items-center gap-2 rounded-sm border border-gunmetal px-2 py-1 font-mono text-[10px] tracking-wider text-secondary">
          <span
            className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT[project.status]}`}
            aria-hidden="true"
          />
          {project.statusLabel}
        </span>
      </div>

      {/* Permanent body */}
      <div className="space-y-4 px-4 py-4 sm:px-5">
        <p className="text-sm leading-relaxed text-secondary">{project.problem}</p>

        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tag) => (
            <span
              key={tag}
              className="rounded-sm border border-gunmetal bg-raise px-2 py-0.5 font-mono text-[10px] tracking-wide text-secondary"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Drawer trigger */}
        <button
          onClick={() => setDrawerOpen((o) => !o)}
          aria-expanded={drawerOpen}
          aria-controls={drawerId}
          className="flex w-full items-center justify-between rounded-sm border border-gunmetal bg-raise/50 px-3 py-2 font-mono text-[11px] tracking-wider text-secondary transition-colors hover:border-gunmetal-bright hover:text-primary"
        >
          <span>ARCHITECTURE DRAWER</span>
          <span
            aria-hidden="true"
            className="transition-transform duration-150"
            style={{ transform: drawerOpen ? "rotate(90deg)" : "none" }}
          >
            &gt;
          </span>
        </button>

        {/* Expandable drawer */}
        <div
          id={drawerId}
          hidden={!drawerOpen}
          className="space-y-4 border-l-2 border-gunmetal pl-4"
        >
          <PipelineDiagram
            nodes={project.pipeline}
            ariaLabel={project.title}
          />
          <ul className="space-y-2">
            {project.architecture.map((line, i) => (
              <li key={i} className="flex gap-2.5 text-[13px] leading-relaxed text-secondary">
                <span className="mt-0.5 shrink-0 font-mono text-[11px] text-muted">
                  [{String(i + 1).padStart(2, "0")}]
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] text-muted">PROOF</p>
            <ul className="mt-2 space-y-1.5">
              {project.proof.map((line) => (
                <li key={line} className="flex gap-2 text-[13px] leading-relaxed text-secondary">
                  <span aria-hidden="true" className="text-accent">✓</span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="text-[13px] leading-relaxed text-secondary">
            <span className="font-mono text-[10px] tracking-[0.2em] text-muted">WHAT I LEARNED&nbsp;&nbsp;</span>
            {project.learned}
          </p>
          <p className="text-[13px] leading-relaxed text-secondary">
            <span className="font-mono text-[10px] tracking-[0.2em] text-muted">HARDEST PART&nbsp;&nbsp;</span>
            {project.hardest}
          </p>
        </div>

        {/* Proof links */}
        <div className="flex flex-wrap gap-3">
          {project.live ? (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-accent/50 bg-accent-dim px-4 py-2 font-mono text-[11px] text-primary transition-colors hover:border-accent">
              ▶ {project.liveLabel}
            </a>
          ) : null}
          {project.github ? (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-gunmetal bg-raise px-4 py-2 font-mono text-[11px] text-secondary transition-colors hover:border-gunmetal-bright hover:text-primary">
              {project.githubLabel} ↗
            </a>
          ) : null}
          {!project.live && !project.github ? (
            <span className="font-mono text-[11px] text-muted">No public demo/repo yet — status stated honestly above.</span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
