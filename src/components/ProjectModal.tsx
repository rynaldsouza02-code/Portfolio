import React, { useEffect } from 'react';
import { CheckCircle2, ExternalLink, Github, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[85] flex items-center justify-center bg-black/60 backdrop-blur-md p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] border border-[var(--line)] bg-[var(--panel)] text-[var(--fg)] p-6 md:p-8 shadow-2xl rv"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="pr-10">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono-label text-[var(--muted)]">
            <span>{project.eyebrow}</span>
            <span>·</span>
            <span>{project.year}</span>
          </div>
          <h3 className="mt-1.5 text-2xl md:text-3xl font-bold tracking-tight">{project.title}</h3>
          <p className="mt-1 text-sm text-[var(--muted)]">
            {project.subtitle} — <span className="font-medium text-[var(--fg)]">{project.role}</span>
          </p>
        </div>

        <div className="mt-5">
          <ProjectVisual project={project} />
        </div>

        <div className="mt-6 space-y-5">
          <div>
            <h4 className="text-[11px] font-mono-label uppercase text-[var(--muted)]">Overview</h4>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg)]/85">{project.summary}</p>
          </div>

          <div>
            <h4 className="text-[11px] font-mono-label uppercase text-[var(--muted)]">Architecture</h4>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg)]/85">{project.architecture}</p>
          </div>

          <div>
            <h4 className="text-[11px] font-mono-label uppercase text-[var(--muted)]">Key Impact</h4>
            <ul className="mt-2 space-y-2">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--fg)]/85">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8FBF7A]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-mono-label uppercase text-[var(--muted)]">Tech Stack</h4>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[var(--line)] bg-[var(--background)] px-3 py-1 text-xs font-medium text-[var(--fg)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--line)] pt-5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-primary-pill inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium"
            >
              Visit Live App
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary-pill inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium"
          >
            <Github className="h-4 w-4" />
            Source Repository
          </a>
          {project.secondaryGithubUrl && (
            <a
              href={project.secondaryGithubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary-pill inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium"
            >
              <Github className="h-4 w-4" />
              Backend Repo
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
