import { EDUCATION, SKILL_GROUPS } from "@/lib/data";

export default function Skills() {
  return (
    <div className="space-y-8">
      {/* Education readout */}
      <div className="rounded-md border border-gunmetal bg-surface px-5 py-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
          EDUCATION
        </p>
        <div className="mt-2 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <p className="text-sm text-primary">
            {EDUCATION.institution}{" "}
            <span className="text-secondary">— {EDUCATION.degree}</span>
          </p>
          <p className="font-mono text-xs text-muted">
            CGPA: <span className="text-accent">{EDUCATION.cgpa}</span> ·{" "}
            {EDUCATION.expected.toUpperCase()}
          </p>
        </div>
      </div>

      {/* Capability matrix — grouped tags, no percentage bars */}
      <div className="space-y-6">
        {SKILL_GROUPS.map((group) => (
          <div key={group.id}>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              <span className="mr-2 text-gunmetal-bright">|</span>
              {group.label}
            </p>
            <ul className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-sm border border-gunmetal bg-surface px-2.5 py-1 font-mono text-xs text-secondary"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
