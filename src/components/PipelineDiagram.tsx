"use client";

interface PipelineDiagramProps {
  nodes: string[];
  ariaLabel: string;
}

/**
 * Monospace ASCII-style pipeline flow: boxed stage labels linked
 * with directional arrows. Scales horizontally, stacks on mobile.
 */
export default function PipelineDiagram({ nodes, ariaLabel }: PipelineDiagramProps) {
  return (
    <div
      role="img"
      aria-label={`Pipeline: ${ariaLabel}`}
      className="overflow-x-auto"
    >
      <ol className="flex w-max max-w-full flex-col items-start gap-1.5 py-1 sm:flex-row sm:items-center sm:flex-wrap">
        {nodes.map((node, i) => (
          <li key={node} className="flex items-center gap-1.5">
            <span
              className={`shine whitespace-nowrap rounded-sm border px-2 py-1 font-mono text-[10px] tracking-wider ${
                i === 0
                  ? "border-gunmetal-bright text-primary"
                  : "border-gunmetal text-secondary"
              }`}
              style={{ "--shine-delay": `${i * 0.6}s` } as React.CSSProperties}
            >
              {node}
            </span>
            {i < nodes.length - 1 && (
              <span
                aria-hidden="true"
                className="font-mono text-[11px] text-muted"
              >
                <span className="sm:hidden">↓</span>
                <span className="hidden sm:inline">→</span>
              </span>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
