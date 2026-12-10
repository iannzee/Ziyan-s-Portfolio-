import { TIMELINE } from "@/lib/data";

const STATUS_DOT: Record<string, string> = {
  COMPLETE: "border-muted bg-muted",
  "IN PROGRESS": "border-accent bg-accent animate-status-pulse",
};

export default function Timeline() {
  return (
    <ol className="relative ml-2 space-y-10 border-l border-gunmetal pl-6 sm:ml-4 sm:pl-10">
      {TIMELINE.map((entry) => (
        <li key={entry.id} className="relative">
          {/* Node marker */}
          <span
            aria-hidden="true"
            className={`absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full border-2 sm:-left-[47px] ${STATUS_DOT[entry.status]}`}
          />
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-base font-medium text-primary sm:text-lg">
              {entry.org}{" "}
              <span className="font-normal text-secondary">— {entry.role}</span>
            </h3>
            <span className="shrink-0 font-mono text-xs text-muted">{entry.period}</span>
          </div>
          <span className="mt-2 inline-block rounded-sm border border-gunmetal px-2 py-0.5 font-mono text-[10px] tracking-wider text-secondary">
            {entry.status}
          </span>
          <ul className="mt-3 space-y-2">
            {entry.points.map((point, i) => (
              <li key={i} className="max-w-2xl text-sm leading-relaxed text-secondary">
                {point}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
