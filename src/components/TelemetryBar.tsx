"use client";

export default function TelemetryBar() {
  const openPalette = () =>
    window.dispatchEvent(new Event("open-command-palette"));

  const isMac =
    typeof navigator !== "undefined" && /Mac|iPod|iPhone|iPad/.test(navigator.platform);

  return (
    <header className="sticky top-0 z-40 border-b border-gunmetal bg-canvas/90 backdrop-blur-sm">
      <div className="mx-auto flex h-11 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-2 overflow-hidden font-mono text-[11px] text-muted sm:text-xs">
          <span
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent animate-status-pulse"
            aria-hidden="true"
          />
          <span className="truncate tracking-wide">
            <span className="text-secondary">SYS.ID: ZIYAN_PATEL</span>
            <span className="mx-1.5 text-gunmetal-bright">//</span>
            <span className="hidden sm:inline">
              HYDERABAD, INDIA
              <span className="mx-1.5 text-gunmetal-bright">//</span>
            </span>
            CGPA: 8.5
            <span className="mx-1.5 text-gunmetal-bright">//</span>
            <span className="hidden md:inline text-secondary">
              OPEN TO ML/AI INTERNSHIPS
            </span>
            <span className="md:hidden text-secondary">OPEN TO ML/AI INTERNSHIPS</span>
          </span>
        </div>

        <button
          onClick={openPalette}
          aria-label="Open command palette"
          className="group flex shrink-0 items-center gap-2 rounded border border-gunmetal px-2 py-1 font-mono text-[11px] text-secondary transition-colors hover:border-gunmetal-bright hover:text-primary"
        >
          <span className="hidden sm:inline text-muted group-hover:text-secondary">
            COMMAND
          </span>
          <kbd className="rounded-sm border border-gunmetal bg-raise px-1.5 py-px text-[10px] text-accent">
            {isMac ? "CMD+K" : "CTRL+K"}
          </kbd>
        </button>
      </div>
    </header>
  );
}
