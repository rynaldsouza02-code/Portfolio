import React from 'react';
import { ProjectItem } from '../data/portfolioData';

interface Props {
  project: ProjectItem;
}

export const ProjectVisual: React.FC<Props> = ({ project }) => {
  return (
    <div className="relative h-56 sm:h-64 w-full overflow-hidden rounded-[1.25rem] border border-[var(--card-line)] bg-[var(--background)] p-5 flex flex-col justify-between transition-transform duration-500 group-hover:scale-[1.01]">
      {/* Window Header Bar */}
      <div className="flex items-center justify-between text-[11px] font-mono-label text-[var(--muted)]">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[var(--muted)]/40" />
          <span className="h-2 w-2 rounded-full bg-[var(--muted)]/40" />
          <span className="h-2 w-2 rounded-full bg-[var(--muted)]/40" />
        </div>
        <span className="rounded-full border border-[var(--line)] bg-[var(--panel)] px-2.5 py-0.5 text-[10px]">
          {project.sourceLabel}
        </span>
      </div>

      {/* Domain Preview Art */}
      {project.visualType === 'agri' && (
        <div className="my-auto grid grid-cols-3 gap-2.5">
          <div className="col-span-2 rounded-xl border border-[var(--line)] bg-[var(--panel)] p-3">
            <div className="flex items-center justify-between text-[10px] font-mono-label text-[#4D7C45] dark:text-[#8FBF7A]">
              <span>SOIL &amp; CROP AI</span>
              <span>98% MATCH</span>
            </div>
            <div className="mt-3 flex items-end gap-1.5 h-14">
              {[38, 62, 54, 82, 74, 94, 88].map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%` }}
                  className="flex-1 rounded-sm bg-[#6B8E60]/80 dark:bg-[#8FBF7A]/80"
                />
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-[var(--line)] bg-[var(--panel)] p-3 flex flex-col justify-between">
            <span className="text-[10px] font-mono-label text-[var(--muted)]">KAUSHAL</span>
            <span className="text-2xl font-bold text-[var(--fg)]">#1</span>
            <span className="text-[10px] text-[var(--muted)]">Sub-sec AI</span>
          </div>
        </div>
      )}

      {project.visualType === 'adaptiq' && (
        <div className="my-auto rounded-xl border border-[var(--line)] bg-[var(--panel)] p-4 space-y-2.5">
          <div className="flex justify-between text-[10px] font-mono-label text-[var(--accent-deep)]">
            <span>ADAPTIVE QUIZ ENGINE</span>
            <span>-45% CURATION</span>
          </div>
          <div className="h-2 w-full rounded-full bg-[var(--surface)] overflow-hidden">
            <div className="h-full w-4/5 rounded-full bg-[var(--fg)]" />
          </div>
          <div className="flex justify-between text-[11px] text-[var(--muted)]">
            <span>300+ Active Student Sessions</span>
            <span>Gemini + MongoDB Atlas</span>
          </div>
        </div>
      )}

      {project.visualType === 'techmanthan' && (
        <div className="my-auto grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-[var(--line)] bg-[var(--panel)] p-3.5">
            <div className="text-[10px] font-mono-label text-[var(--muted)]">REGISTRATIONS</div>
            <div className="mt-1 text-2xl font-bold text-[var(--fg)]">1,200+</div>
            <div className="text-[11px] text-[var(--muted)]">70% faster check-in</div>
          </div>
          <div className="rounded-xl border border-[var(--line)] bg-[var(--panel)] p-3.5 flex flex-col justify-between">
            <div className="flex items-center gap-1.5 text-[10px] font-mono-label text-[#4D7C45] dark:text-[#8FBF7A]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#8FBF7A] animate-pulse" />
              99.9% UPTIME
            </div>
            <div className="text-xs text-[var(--muted)]">Firestore + PDFKit Pass</div>
          </div>
        </div>
      )}

      {project.visualType === 'youtube' && (
        <div className="my-auto rounded-xl border border-[var(--line)] bg-[var(--panel)] p-4">
          <div className="flex items-center justify-between text-[10px] font-mono-label text-[var(--accent-deep)]">
            <span>YT DATA v3 + LLM PIPELINE</span>
            <span>-60% PREP</span>
          </div>
          <div className="mt-3 flex gap-2 flex-wrap">
            {['#SEO-Title', '#SmartTags', '#ChannelMetrics', '#GeminiLLM'].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[var(--line)] bg-[var(--background)] px-2.5 py-1 text-[10px] font-mono-label text-[var(--fg)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {project.visualType === 'animatedcrew' && (
        <div className="my-auto rounded-xl border border-[var(--line)] bg-[var(--panel)] p-3.5">
          <div className="flex items-center justify-between text-[10px] font-mono-label text-[var(--muted)]">
            <span>CREWTUBE STUDIO ENGINE</span>
            <span>6 STYLES</span>
          </div>
          <div className="mt-2.5 grid grid-cols-3 gap-1.5 text-[10px] font-mono-label text-[var(--fg)]">
            {['deep-dive', 'night-file', 'inside-out', 'stick-story', 'paper-atlas', 'tall-tale'].map((m) => (
              <div key={m} className="rounded-lg border border-[var(--line)] bg-[var(--background)] px-2 py-1.5 text-center truncate">
                {m}
              </div>
            ))}
          </div>
        </div>
      )}

      {project.visualType === 'nss' && (
        <div className="my-auto rounded-xl border border-[var(--line)] bg-[var(--panel)] p-4">
          <div className="flex items-center justify-between text-[10px] font-mono-label text-[var(--muted)]">
            <span>NSS HALL OF FAME PODIUM</span>
            <span>LIVE SYNC</span>
          </div>
          <div className="mt-3 flex items-end justify-center gap-3 h-14">
            <div className="w-12 h-9 rounded-t-lg bg-[var(--surface-2)] flex items-center justify-center text-xs font-bold">
              #2
            </div>
            <div className="w-12 h-14 rounded-t-lg bg-[#D4AF37]/85 text-[#1A1818] flex items-center justify-center text-xs font-bold">
              #1
            </div>
            <div className="w-12 h-7 rounded-t-lg bg-[var(--surface)] flex items-center justify-center text-xs font-bold">
              #3
            </div>
          </div>
        </div>
      )}

      {project.visualType === 'palm' && (
        <div className="my-auto rounded-xl border border-[#C4B0B0]/20 bg-[#141212] text-[#E8E4E0] p-4 font-mono-label">
          <div className="flex justify-between text-[10px] text-[#8FBF7A]">
            <span>MEDIAPIPE_HANDS</span>
            <span>LOCK: 100%</span>
          </div>
          <div className="mt-3 flex items-center justify-center gap-3">
            <div className="h-11 w-11 rounded-full border border-dashed border-[#8FBF7A]/70 flex items-center justify-center">
              <div className="h-5 w-5 rounded-full border border-[#8FBF7A] animate-ping" />
            </div>
            <div className="text-[11px] leading-snug text-[#D9C6C6]">
              PALM SCAN READY
              <br />
              PARTICLE + WEB AUDIO HUD
            </div>
          </div>
        </div>
      )}

      {project.visualType === 'chess' && (
        <div className="my-auto flex items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--panel)] p-4">
          <div className="grid grid-cols-4 w-20 h-16 rounded-lg overflow-hidden border border-[var(--line)]">
            {Array.from({ length: 16 }).map((_, idx) => {
              const darkSquare = (Math.floor(idx / 4) + (idx % 4)) % 2 === 1;
              return (
                <div
                  key={idx}
                  className={darkSquare ? 'bg-[#2B2626]' : 'bg-[#EAE3DD]'}
                />
              );
            })}
          </div>
          <div className="text-right">
            <div className="text-[10px] font-mono-label text-[var(--muted)]">THREE.JS 3D</div>
            <div className="text-sm font-bold text-[var(--fg)]">Udupi Chess 2026</div>
            <div className="text-xs text-[var(--muted)]">Playable Board</div>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between pt-2 text-[11px] font-mono-label text-[var(--muted)]">
        <span>{project.impactMetric}</span>
        <span>{project.year}</span>
      </div>
    </div>
  );
};
