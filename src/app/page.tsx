import Footer from "@/components/Footer";
import GitHubStreak from "@/components/GitHubStreak";
import Hero from "@/components/Hero";
import IntroGate from "@/components/IntroGate";
import ZenGuide from "@/components/ZenGuide";
import ModelCard from "@/components/ModelCard";
import Skills from "@/components/Skills";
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
    <div className="mb-8 flex items-end justify-between gap-4 border-b border-gunmetal pb-4">
      <div>
        <p className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.3em] text-accent"><span className="seal h-5 w-5 text-[10px]" aria-hidden="true">心</span>{index}</p>
        <h2 className="font-display mt-2 text-4xl font-light tracking-[0.03em] text-primary sm:text-5xl">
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
      <IntroGate />
      <ZenGuide />
      <main>
        <Hero />

        {/* ── Selected Projects ─────────────────────────────── */}
        <section id="projects" className="border-b border-gunmetal">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <SectionHeader
              index="01 — SELECTED PROJECTS"
              title="Selected Projects"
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
            <SectionHeader index="02 — ABOUT" title="About" subtitle="HYDERABAD OR REMOTE" />
            <p className="max-w-3xl text-base leading-relaxed text-secondary">{ABOUT}</p>
          </div>
        </section>

        {/* ── GitHub Streak ─────────────────────────────────── */}
        <section id="github" className="border-b border-gunmetal">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <SectionHeader index="03 — GITHUB ACTIVITY" title="GitHub Streak" subtitle="PUBLIC CONTRIBUTIONS · UPDATED HOURLY" />
            <GitHubStreak />
          </div>
        </section>

        {/* ── Skills ────────────────────────────────────────── */}
        <section id="skills" className="border-b border-gunmetal">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <SectionHeader
              index="04 — TECHNICAL SKILLS"
              title="Skills"
              subtitle="GROUPED INVENTORY — NO DECORATIVE METRICS"
            />
            <Skills />
          </div>
        </section>

        {/* ── Experience & Training ─────────────────────────── */}
        <section id="experience" className="border-b border-gunmetal">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <SectionHeader
              index="05 — EXPERIENCE & TRAINING"
              title="Experience"
              subtitle="CHRONOLOGICAL RECORD"
            />
            <Timeline />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
