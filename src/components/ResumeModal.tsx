import React, { useEffect, useRef, useState } from 'react';
import { Download, ExternalLink, FileText, Printer, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  LANGUAGES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  STORY_CHAPTERS,
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

const RESUME_PDF_URL = '/Rynal_DSouza_Resume.pdf';

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  const frameRef = useRef<HTMLIFrameElement | null>(null);
  const [viewMode, setViewMode] = useState<'pdf' | 'sheet'>('pdf');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handlePrintPdf = () => {
    if (viewMode === 'pdf') {
      try {
        const win = frameRef.current?.contentWindow;
        if (win) {
          win.focus();
          win.print();
          return;
        }
      } catch {
        // fallback below
      }
      window.open(RESUME_PDF_URL, '_blank', 'noopener,noreferrer');
      return;
    }
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/65 backdrop-blur-md p-3 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${PROFILE.name} Resume`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[1.75rem] border border-[var(--line)] bg-[var(--panel)] text-[var(--fg)] shadow-2xl rv"
      >
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] px-5 py-4">
          <div className="flex items-center gap-3">
            <div>
              <div className="text-[11px] font-mono-label text-[var(--muted)]">
                CURRICULUM VITAE · 2 PAGES
              </div>
              <h3 className="text-base sm:text-lg font-bold tracking-tight text-[var(--fg)]">
                {PROFILE.name} — Resume
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Switch between original PDF embed and responsive sheet */}
            <div className="inline-flex rounded-full border border-[var(--line)] bg-[var(--background)] p-0.5 text-[11px] font-medium">
              <button
                type="button"
                onClick={() => setViewMode('pdf')}
                className={`rounded-full px-3 py-1 transition cursor-pointer ${
                  viewMode === 'pdf'
                    ? 'bg-[var(--fg)] text-[var(--background)]'
                    : 'text-[var(--muted)] hover:text-[var(--fg)]'
                }`}
              >
                Original PDF
              </button>
              <button
                type="button"
                onClick={() => setViewMode('sheet')}
                className={`rounded-full px-3 py-1 transition cursor-pointer ${
                  viewMode === 'sheet'
                    ? 'bg-[var(--fg)] text-[var(--background)]'
                    : 'text-[var(--muted)] hover:text-[var(--fg)]'
                }`}
              >
                Mobile View
              </button>
            </div>

            <a
              href={RESUME_PDF_URL}
              download="Rynal_DSouza_Resume.pdf"
              className="btn-primary-pill inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold hover:opacity-90 transition"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Save PDF</span>
            </a>

            <button
              type="button"
              onClick={handlePrintPdf}
              className="btn-secondary-pill inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print</span>
            </button>

            <a
              href={RESUME_PDF_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary-pill inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium"
              title="Open PDF in new tab"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer ml-1"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Viewer Body */}
        {viewMode === 'pdf' ? (
          <div className="relative flex-1 bg-[#2A2626]/10 dark:bg-black/40 p-2 sm:p-4 flex flex-col">
            <iframe
              ref={frameRef}
              src={`${RESUME_PDF_URL}#view=FitH`}
              title={`${PROFILE.name} Resume PDF`}
              className="h-full w-full flex-1 rounded-xl border border-[var(--line)] bg-white"
            />
            <div className="mt-2 flex items-center justify-between text-[11px] text-[var(--muted)] px-1">
              <span className="inline-flex items-center gap-1.5">
                <FileText className="h-3.5 w-3.5" />
                If PDF preview doesn&apos;t load on mobile, switch to <strong>Mobile View</strong> or click <strong>Save PDF</strong>.
              </span>
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto bg-[#E8E4E0]/50 dark:bg-black/40 p-4 sm:p-8">
            <div className="mx-auto max-w-3xl rounded-xl bg-white text-[#18181B] p-6 sm:p-10 shadow-lg space-y-6 text-xs sm:text-[13px] leading-relaxed">
              {/* Header */}
              <div className="text-center border-b border-zinc-200 pb-4">
                <h1 className="text-2xl font-bold tracking-wide text-zinc-950">
                  {PROFILE.name.toUpperCase()}
                </h1>
                <p className="mt-1 text-xs text-zinc-600">
                  {PROFILE.phone} &nbsp;|&nbsp; {PROFILE.email} &nbsp;|&nbsp; linkedin.com/in/rynal-d-souza-904aa6377 &nbsp;|&nbsp; github.com/{PROFILE.githubHandle}
                </p>
              </div>

              {/* Summary */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-blue-900 border-b border-blue-900/30 pb-1">
                  Professional Summary
                </h2>
                <p className="mt-2 text-zinc-700">
                  Innovative Full-Stack Developer with strong expertise in building scalable, AI-integrated web applications and automated workflows. Proven track record delivering high-performance platforms, developing RESTful APIs, and designing responsive, user-centric interfaces. Adept at leveraging JavaScript, Python, cloud infrastructure, and Generative AI APIs to deliver real-world digital solutions.
                </p>
              </div>

              {/* Technical Skills */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-blue-900 border-b border-blue-900/30 pb-1">
                  Technical Skills
                </h2>
                <div className="mt-2 space-y-1 text-zinc-700">
                  {SKILL_GROUPS.map((g) => (
                    <p key={g.category}>
                      <strong className="text-zinc-900">{g.category}:</strong> {g.items.join(', ')}
                    </p>
                  ))}
                </div>
              </div>

              {/* Experience */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-blue-900 border-b border-blue-900/30 pb-1">
                  Experience
                </h2>
                {STORY_CHAPTERS.filter((c) => c.type === 'experience').map((exp) => (
                  <div key={exp.id} className="mt-2">
                    <div className="flex justify-between font-semibold text-zinc-900">
                      <span>{exp.organization}</span>
                      <span className="font-normal text-zinc-600">{exp.dateSpan}</span>
                    </div>
                    <div className="italic text-zinc-700">{exp.title}</div>
                    <p className="mt-1 text-zinc-700">{exp.summary}</p>
                    {exp.bullets.map((b) => (
                      <p key={b} className="mt-0.5 text-zinc-700">• {b}</p>
                    ))}
                  </div>
                ))}
              </div>

              {/* Featured Projects */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-blue-900 border-b border-blue-900/30 pb-1">
                  Featured Projects
                </h2>
                <div className="mt-2 space-y-3">
                  {PROJECTS.filter((p) => p.featured).map((proj) => (
                    <div key={proj.id}>
                      <div className="flex justify-between font-semibold text-zinc-900">
                        <span>{proj.title} – {proj.subtitle}</span>
                        <span className="font-normal text-zinc-600">{proj.year}</span>
                      </div>
                      <div className="text-[11px] text-zinc-600">
                        {proj.role} | {proj.stack.join(', ')}
                      </div>
                      <ul className="mt-1 list-disc pl-4 text-zinc-700 space-y-0.5">
                        {proj.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Honors & Education */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-blue-900 border-b border-blue-900/30 pb-1">
                  Honors &amp; Achievements
                </h2>
                <ul className="mt-2 list-disc pl-4 text-zinc-700 space-y-1">
                  {STORY_CHAPTERS.filter((c) => c.type === 'award').map((a) => (
                    <li key={a.id}>
                      <strong>{a.title}:</strong> {a.organization} ({a.dateSpan})
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-blue-900 border-b border-blue-900/30 pb-1">
                  Education &amp; Certifications
                </h2>
                <div className="mt-2 space-y-2 text-zinc-700">
                  {STORY_CHAPTERS.filter((c) => c.type === 'education').map((edu) => (
                    <div key={edu.id} className="flex justify-between">
                      <div>
                        <strong className="text-zinc-900">{edu.organization}</strong>
                        <div>{edu.title}</div>
                      </div>
                      <span className="text-zinc-600">{edu.dateSpan}</span>
                    </div>
                  ))}
                  <ul className="pt-1 list-disc pl-4 space-y-0.5">
                    {CERTIFICATIONS.map((c) => (
                      <li key={c.title}>
                        <strong>{c.title}</strong> – {c.issuer}
                      </li>
                    ))}
                  </ul>
                  <p className="pt-1">
                    <strong>Languages:</strong> {LANGUAGES.map((l) => `${l.name} (${l.level})`).join(', ')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
