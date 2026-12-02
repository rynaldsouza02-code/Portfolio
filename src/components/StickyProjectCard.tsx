import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

interface StickyProjectCardProps {
  project: ProjectItem;
  index: number;
  total: number;
  onSelect: (project: ProjectItem) => void;
}

export const StickyProjectCard: React.FC<StickyProjectCardProps> = ({
  project,
  index,
  total,
  onSelect,
}) => {
  const cardRef = useRef<HTMLElement | null>(null);
  const [depth, setDepth] = useState({ scale: 1, dim: 0 });
  const isFlipped = index % 2 === 1;

  useEffect(() => {
    if (index >= total - 1) return;

    const onScroll = () => {
      const el = cardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const stickyTop = 78 + index * 14;
      const next = el.nextElementSibling as HTMLElement | null;
      if (!next) return;
      const nextRect = next.getBoundingClientRect();
      const overlap = Math.max(0, Math.min(1, (rect.bottom - nextRect.top) / Math.max(1, rect.height)));
      if (rect.top <= stickyTop + 4 && overlap > 0) {
        setDepth({
          scale: 1 - overlap * 0.045,
          dim: Math.min(0.22, overlap * 0.22),
        });
      } else {
        setDepth({ scale: 1, dim: 0 });
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [index, total]);

  return (
    <article
      ref={cardRef}
      style={
        {
          '--i': index,
          transform: `scale(${depth.scale})`,
        } as React.CSSProperties
      }
      className="sticky-stack-card group relative p-6 sm:p-8 lg:p-10 shadow-xl"
    >
      {/* Scroll-linked darkening overlay as subsequent card covers it */}
      <div
        className="card__dim pointer-events-none absolute inset-0 z-20 bg-black transition-opacity duration-150"
        style={{ opacity: depth.dim }}
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className={`lg:col-span-5 ${isFlipped ? 'lg:order-2' : 'lg:order-1'}`}>
          <div className="text-[11px] font-mono-label text-[var(--muted)]">{project.eyebrow}</div>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[var(--fg)]">
            {project.title}
          </h2>
          <div className="mt-1 text-sm font-medium text-[var(--accent-deep)]">{project.subtitle}</div>
          <p className="mt-3 text-sm leading-relaxed text-[var(--fg)]/80">{project.summary}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.slice(0, 5).map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[var(--line)] bg-[var(--background)] px-2.5 py-0.5 text-[11px] text-[var(--fg)]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-semibold">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="btn-primary-pill px-4 py-2 cursor-pointer"
            >
              Case Study →
            </button>
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[var(--fg)] underline underline-offset-4"
              >
                Visit Live Site
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-[var(--muted)] font-mono-label">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--live-green)]" />
                {project.impactMetric}
              </span>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[var(--muted)] hover:text-[var(--fg)]"
            >
              <Github className="h-3.5 w-3.5" />
              Repo
            </a>
          </div>
        </div>

        <div
          onClick={() => onSelect(project)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelect(project);
            }
          }}
          className={`lg:col-span-7 cursor-pointer transition-transform duration-500 group-hover:rotate-[-0.5deg] ${
            isFlipped ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <ProjectVisual project={project} />
        </div>
      </div>
    </article>
  );
};
