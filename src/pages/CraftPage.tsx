import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { CRAFT_DOORS, DisciplineSlug, PROJECTS, ProjectItem } from '../data/portfolioData';
import { StickyProjectCard } from '../components/StickyProjectCard';
import { ProjectModal } from '../components/ProjectModal';

interface CraftPageProps {
  slug: DisciplineSlug;
}

export const CraftPage: React.FC<CraftPageProps> = ({ slug }) => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const door = CRAFT_DOORS.find((d) => d.slug === slug) ?? CRAFT_DOORS[0];
  const matchingProjects = PROJECTS.filter((p) => p.disciplines.includes(door.slug));

  return (
    <main className="pt-28 pb-16">
      <section className="shell rv">
        <Link
          to="/home#works"
          className="chip-pill mb-6 inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[var(--fg)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to the doors</span>
        </Link>

        <div className="text-[11px] font-mono-label text-[var(--muted)]">
          DOOR {door.number} · {door.badgeText.toUpperCase()}
        </div>

        <h1 className="mt-3 text-[clamp(34px,8.2vw,100px)] font-bold tracking-[-0.04em] leading-[0.94] text-[var(--fg)]">
          {door.navLabel}
        </h1>

        <p className="mt-5 max-w-[52ch] text-base sm:text-lg leading-relaxed text-[var(--muted)]">
          {door.description}
        </p>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {door.processSteps.map((step) => (
            <div
              key={step.step}
              className="rounded-[1.25rem] border border-[var(--line)] bg-[var(--panel)] p-5"
            >
              <div className="text-[11px] font-mono-label text-[var(--muted)]">STEP {step.step}</div>
              <div className="mt-1.5 text-sm font-bold text-[var(--fg)]">{step.title}</div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">{step.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="stack" className="shell mt-16 space-y-8 pb-16">
        {matchingProjects.map((project, idx) => (
          <StickyProjectCard
            key={project.id}
            project={project}
            index={idx}
            total={matchingProjects.length}
            onSelect={setSelectedProject}
          />
        ))}
      </section>

      <div className="shell pt-4">
        <Link
          to="/home#works"
          className="chip-pill inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[var(--fg)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to the doors</span>
        </Link>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </main>
  );
};
