type Day = { date: string; level: number; count: number };

async function getStreak(): Promise<{ total: number; current: number; longest: number; today: number; days: Day[] } | null> {
  try {
    const res = await fetch("https://github.com/users/iannzee/contributions", {
      headers: { "User-Agent": "ziyan-portfolio" },
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const html = await res.text();
    const idDate: Record<string, string> = {};
    for (const m of html.matchAll(/data-date="(\d{4}-\d{2}-\d{2})" id="(contribution-day-component-\d+-\d+)"/g)) idDate[m[2]] = m[1];
    const counts: Record<string, number> = {};
    for (const m of html.matchAll(/for="contribution-day-component-(\d+)-(\d+)"[^>]*>([^<]+)/g)) {
      const d = idDate[`contribution-day-component-${m[1]}-${m[2]}`];
      const cm = m[3].match(/^(\d+) contribution/);
      if (d) counts[d] = cm ? Number(cm[1]) : 0;
    }
    const seen = new Set<string>();
    const days: Day[] = [];
    for (const m of html.matchAll(/data-date="(\d{4}-\d{2}-\d{2})"[^>]*data-level="(\d)"/g)) {
      if (seen.has(m[1])) continue;
      seen.add(m[1]);
      days.push({ date: m[1], level: Number(m[2]), count: counts[m[1]] ?? (Number(m[2]) > 0 ? 1 : 0) });
    }
    days.sort((a, b) => (a.date < b.date ? -1 : 1));
    if (!days.length) return null;
    const total = days.reduce((a, d) => a + d.count, 0);
    let longest = 0, run = 0;
    for (const d of days) { run = d.count > 0 ? run + 1 : 0; longest = Math.max(longest, run); }
    let i = days.length - 1;
    if (days[i].count === 0) i--;
    let current = 0;
    while (i >= 0 && days[i].count > 0) { current++; i--; }
    return { total, current, longest, today: days[days.length - 1].count, days: days.slice(-371) };
  } catch {
    return null;
  }
}

const COLORS = ["#e7dfcf", "#c9d6c0", "#8fae8b", "#4f7d5a", "#24543a"];

export default async function GitHubStreak() {
  const g = await getStreak();
  if (!g) return null;
  const stats: [string, string][] = [
    [`🔥 ${g.current}`, "day current streak"],
    [`🏆 ${g.longest}`, "day longest streak"],
    [String(g.total), "contributions · last year"],
    [String(g.today), "today"],
  ];
  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map(([v, label]) => (
          <div key={label} className="rounded-2xl border border-gunmetal bg-surface p-4 shadow-sm text-center">
            <p className="text-2xl font-semibold text-primary">{v}</p>
            <p className="mt-1 font-mono text-[10px] tracking-wider text-muted">{label.toUpperCase()}</p>
          </div>
        ))}
      </div>
      <div
        role="img"
        aria-label={`GitHub contribution calendar for iannzee: ${g.total} contributions in the last year, current streak ${g.current} days`}
        className="mt-4 grid overflow-x-auto pb-2"
        style={{ gridTemplateRows: "repeat(7, 11px)", gridAutoFlow: "column", gridAutoColumns: "11px", gap: "3px" }}
      >
        {g.days.map((d) => (
          <span
            key={d.date}
            title={`${d.date}: ${d.count} contribution${d.count === 1 ? "" : "s"}`}
            style={{ background: COLORS[Math.min(4, d.level)], width: 11, height: 11, borderRadius: 2, display: "block" }}
          />
        ))}
      </div>
      <p className="mt-2 font-mono text-[10px] tracking-wider text-muted">
        LESS → MORE ·{" "}
        <a href="https://github.com/iannzee" target="_blank" rel="noopener noreferrer" className="underline">
          GITHUB.COM/IANNZEE ↗
        </a>
      </p>
    </div>
  );
}
