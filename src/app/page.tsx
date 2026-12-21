import BatLanding from "@/components/BatLanding";
import CommandPalette from "@/components/CommandPalette";
import Footer from "@/components/Footer";
import GitHubStreak from "@/components/GitHubStreak";
import Hero from "@/components/Hero";
import ModelCard from "@/components/ModelCard";
import Skills from "@/components/Skills";
import TelemetryBar from "@/components/TelemetryBar";
import Timeline from "@/components/Timeline";
import { ABOUT, PROJECTS } from "@/lib/data";

function SectionHeader({
  index,
  title,
  subtitle,
}: {
  index: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4 border-b border-gunmetal pb-3">
      <div>
        <p className="font-mono text-[11px] tracking-[0.2em] text-muted">{index}</p>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
          {title}
        </h2>
      </div>
      <p className="hidden shrink-0 pb-1 font-mono text-[10px] tracking-wider text-muted sm:block">
        {subtitle}
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <TelemetryBar />
      <main>
        <BatLanding />
        <Hero />

        {/* ── Selected Projects ─────────────────────────────── */}
        <section id="projects" className="border-b border-gunmetal">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <SectionHeader
              index="01 // SELECTED PROJECTS"
              title="Model Cards"
              subtitle="LIVE DEMO + PUBLIC REPOS · CLICK ARCHITECTURE TO EXPAND"
            />
            <div className="grid gap-6 lg:grid-cols-2">
              {PROJECTS.map((project, i) => (
                <ModelCard key={project.id} project={project} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* ── About / what I am looking for ─────────────────── */}
        <section id="about" className="border-b border-gunmetal">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <SectionHeader index="00 // ABOUT" title="What I Am Looking For" subtitle="HYDERABAD OR REMOTE" />
            <p className="max-w-3xl text-base leading-relaxed text-secondary">{ABOUT}</p>
          </div>
        </section>

        {/* ── GitHub Streak ─────────────────────────────────── */}
        <section id="github" className="border-b border-gunmetal">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <SectionHeader index="01B // GITHUB ACTIVITY" title="GitHub Streak" subtitle="PUBLIC CONTRIBUTIONS · UPDATED HOURLY" />
            <GitHubStreak />
          </div>
        </section>

        {/* ── Skills ────────────────────────────────────────── */}
        <section id="skills" className="border-b border-gunmetal">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <SectionHeader
              index="02 // TECHNICAL SKILLS"
              title="Capability Matrix"
              subtitle="GROUPED INVENTORY — NO DECORATIVE METRICS"
            />
            <Skills />
          </div>
        </section>

        {/* ── Experience & Training ─────────────────────────── */}
        <section id="experience" className="border-b border-gunmetal">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <SectionHeader
              index="03 // EXPERIENCE & TRAINING"
              title="Training Log"
              subtitle="CHRONOLOGICAL RECORD"
            />
            <Timeline />
          </div>
        </section>
      </main>
      <Footer />
      <CommandPalette />
    </>
  );
}
