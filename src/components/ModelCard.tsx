"use client";

import { useState } from "react";
import type { Project } from "@/lib/data";
import PipelineDiagram from "./PipelineDiagram";

const STATUS_DOT: Record<Project["status"], string> = {
  ONGOING: "bg-accent animate-status-pulse",
  DEPLOYED: "bg-accent",
  COMPLETE: "bg-muted",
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
      className="shine panel-edge rounded-md border border-gunmetal bg-surface transition-colors hover:border-gunmetal-bright"
      style={{ "--shine-delay": `${index * 1.1}s` } as React.CSSProperties}
    >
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
        </div>

        {/* Footer link */}
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-mono text-[11px] text-secondary transition-colors hover:text-primary"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
          </svg>
          <span>{project.githubLabel}</span>
        </a>
      </div>
    </article>
  );
}
