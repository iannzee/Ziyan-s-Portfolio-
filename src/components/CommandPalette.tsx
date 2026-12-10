"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CONTACT } from "@/lib/data";

interface Command {
  id: string;
  group: "NAVIGATE" | "COPY" | "OPEN";
  label: string;
  hint: string;
  run: () => void;
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const copyToClipboard = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard API can be blocked; fall back to a temp textarea.
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
  }, []);

  const scrollToSection = useCallback((id: string) => {
    setOpen(false);
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    });
  }, []);

  const commands: Command[] = useMemo(
    () => [
      {
        id: "nav-projects",
        group: "NAVIGATE",
        label: "Selected Projects",
        hint: "MODEL CARDS",
        run: () => scrollToSection("projects"),
      },
      {
        id: "nav-skills",
        group: "NAVIGATE",
        label: "Technical Skills",
        hint: "CAPABILITY MATRIX",
        run: () => scrollToSection("skills"),
      },
      {
        id: "nav-experience",
        group: "NAVIGATE",
        label: "Experience & Training Log",
        hint: "TIMELINE",
        run: () => scrollToSection("experience"),
      },
      {
        id: "nav-contact",
        group: "NAVIGATE",
        label: "Contact",
        hint: "FOOTER",
        run: () => scrollToSection("contact"),
      },
      {
        id: "copy-email",
        group: "COPY",
        label: CONTACT.email,
        hint: "COPY EMAIL",
        run: () => copyToClipboard(CONTACT.email),
      },
      {
        id: "copy-phone",
        group: "COPY",
        label: CONTACT.phone,
        hint: "COPY PHONE",
        run: () => copyToClipboard(CONTACT.phone),
      },
      {
        id: "open-github",
        group: "OPEN",
        label: "github.com/iannzee",
        hint: "OPEN GITHUB",
        run: () => window.open(CONTACT.github, "_blank", "noopener,noreferrer"),
      },
      {
        id: "download-resume",
        group: "OPEN",
        label: "Download Resume (PDF)",
        hint: "OPEN /RESUME.PDF",
        run: () => window.open(CONTACT.resumePath, "_blank", "noopener,noreferrer"),
      },
    ],
    [copyToClipboard, scrollToSection],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q),
    );
  }, [commands, query]);

  const openPalette = useCallback(() => {
    setQuery("");
    setActiveIndex(0);
    setOpen(true);
  }, []);

  // Global key handler: Cmd/Ctrl+K to toggle, Escape to close.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
        setQuery("");
        setActiveIndex(0);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openPalette]);

  // TelemetryBar raises this custom event to open the palette.
  useEffect(() => {
    const onOpenEvent = () => openPalette();
    window.addEventListener("open-command-palette", onOpenEvent);
    return () => window.removeEventListener("open-command-palette", onOpenEvent);
  }, [openPalette]);

  // Lock scroll and focus the input while open.
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      const t = setTimeout(() => inputRef.current?.focus(), 0);
      return () => {
        clearTimeout(t);
        document.body.style.overflow = "";
      };
    }
  }, [open]);

  // Keep the active row in view during keyboard navigation.
  useEffect(() => {
    const row = listRef.current?.children[activeIndex] as HTMLElement | undefined;
    row?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  const execute = useCallback(
    (cmd: Command | undefined) => {
      if (!cmd) return;
      if (cmd.group === "COPY") {
        cmd.run();
        setCopiedId(cmd.id);
        setTimeout(() => {
          setCopiedId(null);
          setOpen(false);
        }, 650);
        return;
      }
      setOpen(false);
      // Defer so overflow unlock lands before the smooth scroll.
      setTimeout(() => cmd.run(), 0);
    },
    [],
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      execute(filtered[activeIndex]);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      {/* Backdrop */}
      <button
        aria-label="Close command palette"
        className="absolute inset-0 bg-black/70 backdrop-blur-[2px]"
        onClick={() => setOpen(false)}
        tabIndex={-1}
      />

      <div className="relative w-full max-w-xl overflow-hidden rounded-md border border-gunmetal bg-surface shadow-2xl shadow-black/60">
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-gunmetal bg-raise/60 px-4 py-3">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent animate-status-pulse" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={onKeyDown}
            placeholder="Execute directive..."
            className="w-full bg-transparent font-mono text-sm text-primary placeholder:text-muted focus:outline-none"
            aria-label="Search commands"
          />
          <kbd className="hidden shrink-0 rounded border border-gunmetal px-1.5 py-0.5 font-mono text-[10px] text-muted sm:block">
            ESC
          </kbd>
        </div>

        {/* Command list */}
        <div ref={listRef} className="max-h-[46vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-6 text-center font-mono text-xs text-muted">
              NO MATCHING DIRECTIVES
            </p>
          ) : (
            filtered.map((cmd, i) => {
              const isCopied = copiedId === cmd.id;
              return (
                <button
                  key={cmd.id}
                  onClick={() => execute(cmd)}
                  onMouseEnter={() => setActiveIndex(i)}
                  className={`flex w-full items-center justify-between gap-3 rounded-sm px-3 py-2.5 text-left transition-colors ${
                    i === activeIndex ? "bg-raise" : "bg-transparent"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span
                      className={`font-mono text-[10px] tracking-wider ${
                        i === activeIndex ? "text-accent" : "text-muted"
                      }`}
                    >
                      {cmd.id.startsWith("copy") ? "[*]" : "[>]"}
                    </span>
                    <span className="truncate text-sm text-primary">
                      {isCopied ? "Copied to clipboard" : cmd.label}
                    </span>
                  </span>
                  <span
                    className={`shrink-0 font-mono text-[10px] tracking-wider ${
                      isCopied ? "text-accent" : "text-muted"
                    }`}
                  >
                    {isCopied ? "DONE" : cmd.hint}
                  </span>
                </button>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-gunmetal px-4 py-2.5 font-mono text-[10px] text-muted">
          <span>↑↓ NAVIGATE · ENTER EXECUTE · ESC CLOSE</span>
          <span className="hidden sm:inline">{filtered.length} OF {commands.length} DIRECTIVES</span>
        </div>
      </div>
    </div>
  );
}
