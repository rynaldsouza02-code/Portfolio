import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';
import { PROFILE, ProjectCategory, PROJECTS, ProjectItem } from '../data/portfolioData';
import { StickyProjectCard } from '../components/StickyProjectCard';
import { ProjectModal } from '../components/ProjectModal';

const CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'AI & Automation',
  'Full-Stack Web',
  'Interactive & Event Tech',
];

export const WorkPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');
  const [query, setQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filtered = useMemo(() => {
    return PROJECTS.filter((p) => {
      const catMatch = activeCategory === 'All' || p.category === activeCategory;
      const q = query.trim().toLowerCase();
      const textMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q));
      return catMatch && textMatch;
    });
  }, [activeCategory, query]);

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

        <div>
          <div className="text-[11px] font-mono-label text-[var(--muted)]">
            ARCHIVE · {PROJECTS.length} SHIPPED BUILDS
          </div>
          <h1 className="mt-3 text-[clamp(34px,8.2vw,100px)] font-bold tracking-[-0.04em] leading-[0.94] text-[var(--fg)]">
            Selected Work
          </h1>
          <p className="mt-4 max-w-[52ch] text-base text-[var(--muted)]">
            Featured platforms from my resume alongside live repositories from{' '}
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="underline text-[var(--fg)]"
            >
              github.com/{PROFILE.githubHandle}
            </a>
            .
          </p>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[var(--fg)] text-[var(--background)]'
                    : 'chip-pill text-[var(--fg)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--muted)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter stack or title..."
              className="w-full rounded-full border border-[var(--line)] bg-[var(--panel)] pl-9 pr-4 py-2 text-xs text-[var(--fg)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--fg)]"
            />
          </div>
        </div>
      </section>

      <section id="stack" className="shell mt-12 space-y-8 pb-16">
        {filtered.map((project, idx) => (
          <StickyProjectCard
            key={project.id}
            project={project}
            index={idx}
            total={filtered.length}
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
