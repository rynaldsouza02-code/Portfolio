import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUp } from 'lucide-react';
import { CRAFT_DOORS, PROFILE } from '../data/portfolioData';

interface FooterProps {
  onOpenHireModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenHireModal }) => {
  const [scrollPct, setScrollPct] = useState(0);
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      setScrollPct(pct);
      setShowTopBtn(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const radius = 19;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - scrollPct);

  return (
    <>
      <div className="sfw bg-[var(--background)] pt-12">
        <footer className="sf rounded-t-[2rem] bg-[#1A1818] dark:bg-[#0F0E0E] text-[#E8E4E0] border-t border-white/10">
          <div className="shell py-16 md:py-24">
            {/* Availability Eyebrow */}
            <div className="inline-flex items-center gap-2.5 text-xs font-mono-label text-[#E8E4E0]/75">
              <span className="h-2 w-2 rounded-full bg-[#8FBF7A] animate-pulse" />
              <span>AVAILABLE FOR NEW WORK</span>
            </div>

            {/* Oversized Two-Tone Headline */}
            <h2 className="mt-5 text-[clamp(2.5rem,7vw,6.2rem)] font-bold tracking-[-0.04em] leading-[0.96]">
              <span className="block text-[#E8E4E0]">Need something built?</span>
              <span className="block text-[#E8E4E0]/40">Let&apos;s make it happen.</span>
            </h2>

            <p className="mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-[#E8E4E0]/70">
              Full-stack web applications, AI automation pipelines, and responsive interactive interfaces engineered cleanly by {PROFILE.name}.
            </p>

            {/* Primary + Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenHireModal}
                className="inline-flex items-center gap-3 rounded-full bg-[#E8E4E0] pl-5 pr-2 py-2 text-sm font-semibold text-[#1A1818] hover:opacity-90 transition cursor-pointer"
              >
                <span>Hire me</span>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#1A1818] text-[#E8E4E0]">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>
              <Link
                to="/work"
                className="inline-flex items-center rounded-full border border-[#E8E4E0]/20 px-5 py-2.5 text-sm font-medium text-[#E8E4E0] hover:border-[#E8E4E0]/45 transition"
              >
                See my work
              </Link>
            </div>

            {/* Hairline Divider + 3-Column Link Grid */}
            <div className="mt-16 border-t border-white/12 pt-12 grid grid-cols-1 md:grid-cols-12 gap-10 text-sm">
              <div className="md:col-span-5">
                <div className="text-[11px] font-mono-label text-[#E8E4E0]/45 mb-4">WORK</div>
                <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-[#E8E4E0]/85">
                  {CRAFT_DOORS.map((door) => (
                    <Link
                      key={door.slug}
                      to={door.route}
                      className="hover:text-white transition-colors"
                    >
                      {door.navLabel}
                    </Link>
                  ))}
                  <Link to="/work" className="hover:text-white transition-colors">
                    All Projects (8)
                  </Link>
                </div>
              </div>

              <div className="md:col-span-3">
                <div className="text-[11px] font-mono-label text-[#E8E4E0]/45 mb-4">NAVIGATE</div>
                <ul className="space-y-2.5 text-[#E8E4E0]/85">
                  <li>
                    <Link to="/home" className="hover:text-white transition-colors">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link to="/my-story" className="hover:text-white transition-colors">
                      My story
                    </Link>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenHireModal}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Contact
                    </button>
                  </li>
                </ul>
              </div>

              <div className="md:col-span-4">
                <div className="text-[11px] font-mono-label text-[#E8E4E0]/45 mb-4">STATUS</div>
                <ul className="space-y-2 text-[#E8E4E0]/80">
                  <li className="inline-flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#8FBF7A]" />
                    <span>{PROFILE.availability}</span>
                  </li>
                  <li>{PROFILE.location}</li>
                  <li>
                    <a href={`mailto:${PROFILE.email}`} className="underline decoration-white/25 hover:text-white">
                      {PROFILE.email}
                    </a>
                  </li>
                  <li className="text-xs text-[#E8E4E0]/55">{PROFILE.phone}</li>
                </ul>
              </div>
            </div>

            {/* Bottom Legal Bar */}
            <div className="mt-14 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E8E4E0]/50">
              <span>© 2026 {PROFILE.name}</span>
              <div className="flex items-center gap-5">
                <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hover:text-white">
                  GitHub
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hover:text-white">
                  LinkedIn
                </a>
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="inline-flex items-center gap-1 hover:text-white cursor-pointer"
                >
                  Back to top <ArrowUp className="h-3 w-3" />
                </button>
              </div>
            </div>
          </div>
        </footer>
      </div>

      {/* Floating Circular Back-To-Top with Scroll Progress Ring */}
      {showTopBtn && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--panel)] text-[var(--fg)] shadow-lg hover:scale-105 transition cursor-pointer"
        >
          <svg className="absolute inset-0 h-12 w-12 -rotate-90" viewBox="0 0 48 48">
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke="var(--line)"
              strokeWidth="2"
            />
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke="var(--fg)"
              strokeWidth="2"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
            />
          </svg>
          <ArrowUp className="relative h-4 w-4" />
        </button>
      )}
    </>
  );
};
