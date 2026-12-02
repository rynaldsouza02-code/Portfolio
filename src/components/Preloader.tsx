import React, { useEffect, useState } from 'react';

const PILLS = [
  "Rynal D'Souza",
  'Full-Stack Web',
  'AI & Automation',
  'UI/UX & 3D',
  'Cloud & Security',
];

export const Preloader: React.FC = () => {
  const [visible, setVisible] = useState<boolean>(() => {
    try {
      return !sessionStorage.getItem('rynal-preloaded');
    } catch {
      return false;
    }
  });
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!visible) return;

    const start = performance.now();
    const duration = 950;
    let rafId = 0;

    const tick = (now: number) => {
      const pct = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setExiting(true);
        try {
          sessionStorage.setItem('rynal-preloaded', '1');
        } catch {
          // ignore
        }
        setTimeout(() => setVisible(false), 380);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [visible]);

  if (!visible) return null;

  const dismissNow = () => {
    try {
      sessionStorage.setItem('rynal-preloaded', '1');
    } catch {
      // ignore
    }
    setExiting(true);
    setTimeout(() => setVisible(false), 260);
  };

  return (
    <div
      onClick={dismissNow}
      className={`fixed inset-0 z-[100] flex flex-col justify-between bg-[#141212] text-[#E8E4E0] px-6 py-8 md:px-14 md:py-10 cursor-pointer transition-opacity duration-400 ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex items-center justify-between text-[11px] font-mono-label text-[#857878]">
        <span>PORTFOLIO · 2026</span>
        <span>CLICK TO SKIP</span>
      </div>

      {/* 5 Stacked wide rounded pills */}
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-2.5 my-auto">
        {PILLS.map((label, idx) => {
          const threshold = idx * 18;
          const active = progress >= threshold;
          return (
            <div
              key={label}
              style={{ transitionDelay: `${idx * 45}ms` }}
              className={`w-full rounded-full border px-6 py-3 text-center text-sm sm:text-base font-semibold tracking-tight transition-all duration-300 ${
                active
                  ? 'border-[#E8E4E0]/25 bg-[#252121] text-[#E8E4E0] translate-y-0 opacity-100'
                  : 'border-white/5 bg-[#1C1919] text-[#857878] translate-y-2 opacity-40'
              }`}
            >
              {label}
            </div>
          );
        })}
      </div>

      {/* Bottom counter + progress bar */}
      <div className="flex items-end justify-between gap-6">
        <div>
          <div className="text-[11px] font-mono-label uppercase text-[#857878]">
            OPENING UP THE WORK
          </div>
          <div className="mt-1 text-4xl sm:text-5xl font-bold font-mono-label tabular-nums tracking-tight">
            {String(progress).padStart(3, '0')}
          </div>
        </div>
        <div className="w-44 sm:w-64 pb-2">
          <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-[#E8E4E0] transition-[width] duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
