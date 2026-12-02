import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowDown, ArrowRight, Check, ExternalLink, Github, Printer, RotateCcw, Sparkles } from 'lucide-react';
import {
  CALENDAR_ROLES,
  CERTIFICATIONS,
  CRAFT_DOORS,
  CraftDoor,
  LANGUAGES,
  PROFILE,
  PROJECTS,
  ProjectItem,
  SKILL_GROUPS,
  STORY_CHAPTERS,
} from '../data/portfolioData';
import { ProjectModal } from '../components/ProjectModal';
import { ResumeModal } from '../components/ResumeModal';

interface HomePageProps {
  onOpenHireModal: () => void;
  onOpenAbilityCard: () => void;
  initialSection?: 'about' | 'works';
}

const OdometerDigit: React.FC<{ digit: string; delayMs: number }> = ({ digit, delayMs }) => {
  const num = Number.isNaN(Number(digit)) ? 0 : Number(digit);
  return (
    <span className="odometer-col">
      <span
        className="odometer-strip"
        style={{
          transform: `translateY(-${num}em)`,
          transitionDelay: `${delayMs}ms`,
        }}
      >
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <span key={n}>{n}</span>
        ))}
      </span>
    </span>
  );
};

export const HomePage: React.FC<HomePageProps> = ({
  onOpenHireModal,
  onOpenAbilityCard,
  initialSection,
}) => {
  const navigate = useNavigate();
  const [roleIndex, setRoleIndex] = useState(0);
  const [prevRoleIndex, setPrevRoleIndex] = useState<number | null>(null);
  const [flipKey, setFlipKey] = useState(0);
  const [hoveredDoor, setHoveredDoor] = useState<CraftDoor | null>(null);
  const [openingDoorSlug, setOpeningDoorSlug] = useState<string | null>(null);
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [paintPos, setPaintPos] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 45,
    active: false,
  });
  const chapterRefs = useRef<(HTMLDivElement | null)[]>([]);
  const figRef = useRef<HTMLDivElement | null>(null);

  const advanceRole = () => {
    setRoleIndex((current) => {
      setPrevRoleIndex(current);
      setFlipKey((k) => k + 1);
      return (current + 1) % CALENDAR_ROLES.length;
    });
  };

  // Spiral Flip Calendar auto-cycle
  useEffect(() => {
    const id = setInterval(() => {
      advanceRole();
    }, 3400);
    return () => clearInterval(id);
  }, []);

  // Scroll directly to section if mounted as /my-story
  useEffect(() => {
    if (!initialSection) return;
    const t = setTimeout(() => {
      const target = document.getElementById(initialSection);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
    return () => clearTimeout(t);
  }, [initialSection]);

  // Story scrollspy for odometer digits + timeline progress dot
  useEffect(() => {
    const onScroll = () => {
      const mid = window.innerHeight * 0.45;
      let bestIdx = 0;
      let bestDist = Infinity;

      chapterRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - mid);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });

      setActiveChapterIdx(bestIdx);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const activeRole = CALENDAR_ROLES[roleIndex];
  const prevRole = prevRoleIndex !== null ? CALENDAR_ROLES[prevRoleIndex] : null;
  const activeChapter = STORY_CHAPTERS[activeChapterIdx] ?? STORY_CHAPTERS[0];

  const handleDoorClick = (door: CraftDoor) => {
    setOpeningDoorSlug(door.slug);
    setTimeout(() => {
      navigate(door.route);
    }, 460);
  };

  const scrollToWorks = () => {
    document.getElementById('works')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = figRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPaintPos({ x, y, active: true });
  };

  return (
    <main>
      {/* SECTION 1 — HERO (#home.hero) */}
      <section
        id="home"
        className="hero-surface relative min-h-[100svh] flex flex-col justify-between pt-20 overflow-hidden z-10"
      >
        <div className="hero-vignette pointer-events-none absolute inset-0" />

        <div className="shell relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pt-4">
          {/* Left Column */}
          <div className="lg:col-span-7 pb-10 lg:pb-16 rv">
            <div className="inline-flex items-center gap-2 text-xs font-mono-label text-[var(--muted)]">
              <span className="h-2 w-2 rounded-full bg-[var(--live-green)]" />
              <span>INDEPENDENT DEVELOPER &amp; AI ARCHITECT</span>
            </div>

            <h1 className="mt-4 text-[clamp(2.5rem,6vw,5.2rem)] font-bold tracking-[-0.04em] leading-[0.98] text-[var(--fg)]">
              Hi, I&apos;m {PROFILE.shortName}.
              <span className="block text-[var(--muted)] font-normal mt-1">I am a</span>
            </h1>

            {/* 3D Tilted Spiral Flip-Calendar (.cal) */}
            <div className="cal mt-7 max-w-[390px]">
              <div
                onClick={advanceRole}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    advanceRole();
                  }
                }}
                aria-label="Flip role card"
                className="cal__body cursor-pointer select-none"
              >
                <div className="cal__stand" />

                <div className="cal__page px-6 pt-8 pb-5">
                  {/* Punched Holes + Metallic Spiral Rings */}
                  <div className="pointer-events-none absolute -top-2.5 left-5 right-5 flex justify-between z-20">
                    {Array.from({ length: 9 }).map((_, idx) => (
                      <div key={idx} className="flex flex-col items-center">
                        <span className="h-5 w-2 rounded-full border border-[#8A827C] bg-gradient-to-b from-[#FAF8F6] via-[#B7AFA9] to-[#6E6762] shadow-sm" />
                        <span className="-mt-1 h-2 w-2 rounded-full bg-[#3A3634]/75" />
                      </div>
                    ))}
                  </div>

                  {/* Base Role Content */}
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <div className="text-2xl sm:text-[1.75rem] font-bold tracking-tight text-[#1A1818]">
                        {activeRole.role}
                      </div>
                      <div className="mt-1 text-xs font-mono-label text-[#857878]">
                        {activeRole.sub}
                      </div>
                    </div>
                    <div className="text-xs font-mono-label text-[#857878] shrink-0">
                      {String(roleIndex + 1).padStart(2, '0')} /{' '}
                      {String(CALENDAR_ROLES.length).padStart(2, '0')}
                    </div>
                  </div>

                  {/* Animated 3D Top-Hinged Flipping Leaf Overlay */}
                  {prevRole && (
                    <div
                      key={flipKey}
                      className="cal__leaf-flip pointer-events-none absolute inset-0 rounded-[1.1rem] bg-gradient-to-b from-[#fbfaf7] to-[#efece6] px-6 pt-8 pb-5 flex items-end justify-between gap-4 shadow-md"
                    >
                      <div>
                        <div className="text-2xl sm:text-[1.75rem] font-bold tracking-tight text-[#1A1818]">
                          {prevRole.role}
                        </div>
                        <div className="mt-1 text-xs font-mono-label text-[#857878]">
                          {prevRole.sub}
                        </div>
                      </div>
                      <div className="text-xs font-mono-label text-[#857878] shrink-0">
                        {String(((roleIndex - 1 + CALENDAR_ROLES.length) % CALENDAR_ROLES.length) + 1).padStart(2, '0')}{' '}
                        / {String(CALENDAR_ROLES.length).padStart(2, '0')}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenHireModal}
                className="btn-primary-pill inline-flex items-center gap-3 pl-5 pr-2 py-2 text-sm font-semibold hover:opacity-90 transition cursor-pointer"
              >
                <span>Hire me</span>
                <span className="badge-circle inline-flex h-7 w-7 items-center justify-center rounded-full">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>

              <button
                type="button"
                onClick={scrollToWorks}
                className="btn-secondary-pill inline-flex items-center px-5 py-2.5 text-sm font-medium transition cursor-pointer"
              >
                See my work
              </button>
            </div>
          </div>

          {/* Right Column: Backgroundless Cutout Portrait (.fig) Flush on Bottom Hairline + Liquid Color Reveal */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end self-end">
            <div
              ref={figRef}
              onClick={onOpenAbilityCard}
              onPointerMove={handleHeroPointerMove}
              onPointerLeave={() => setPaintPos((p) => ({ ...p, active: false }))}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpenAbilityCard();
                }
              }}
              aria-label="Open Rynal's 3D Ability Card"
              className="fig relative w-[290px] sm:w-[350px] lg:w-[410px] aspect-[801/1033] cursor-pointer select-none flex items-end justify-center"
            >
              {/* Subtle ambient radial aura behind silhouette */}
              <div
                className="pointer-events-none absolute inset-x-4 bottom-0 top-12 rounded-full opacity-55 blur-3xl transition-opacity duration-500"
                style={{
                  background:
                    'radial-gradient(circle at 50% 45%, rgba(196, 176, 176, 0.35), transparent 70%)',
                }}
              />

              {/* Layer 1: B&W Editorial Cutout Portrait (no box, no border, flush bottom) */}
              <img
                src={PROFILE.avatarUrl}
                alt={PROFILE.name}
                className="relative z-10 h-full w-full object-contain object-bottom grayscale contrast-[1.08] drop-shadow-[0_18px_28px_rgba(0,0,0,0.18)]"
              />

              {/* Layer 2: Liquid Spotlight Full-Color Paint Reveal (.hero__paint) */}
              <img
                src={PROFILE.avatarUrl}
                alt=""
                aria-hidden="true"
                style={{
                  maskImage: paintPos.active
                    ? `radial-gradient(circle 145px at ${paintPos.x}% ${paintPos.y}%, #000 0%, rgba(0,0,0,0.65) 45%, transparent 100%)`
                    : 'radial-gradient(circle 0px at 50% 50%, #000 0%, transparent 100%)',
                  WebkitMaskImage: paintPos.active
                    ? `radial-gradient(circle 145px at ${paintPos.x}% ${paintPos.y}%, #000 0%, rgba(0,0,0,0.65) 45%, transparent 100%)`
                    : 'radial-gradient(circle 0px at 50% 50%, #000 0%, transparent 100%)',
                  transition: paintPos.active ? 'none' : 'opacity 0.45s ease',
                  opacity: paintPos.active ? 1 : 0,
                }}
                className="pointer-events-none absolute inset-0 z-20 h-full w-full object-contain object-bottom contrast-[1.04]"
              />

              {/* Frosted Dark Pill Overlaid on Lower-Left of Cutout */}
              <span className="fig__card absolute bottom-5 left-2 sm:left-4 z-30 inline-flex items-center gap-2 rounded-full text-[#E8E4E0] border border-white/15 px-4 py-2.5 text-xs font-medium shadow-lg">
                <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
                <span>My ability card</span>
              </span>
            </div>
          </div>
        </div>

        {/* Bottom 3.5rem Hairline Status Bar */}
        <div className="relative z-20 border-t border-[var(--line)]">
          <div className="shell h-14 flex items-center justify-between text-[11px] font-mono-label text-[var(--muted)]">
            <span className="inline-flex items-center gap-2 text-[var(--fg)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--live-green)]" />
              AVAILABLE FOR WORK
            </span>
            <span className="hidden sm:inline">{PROFILE.location.toUpperCase()}</span>
            <button
              type="button"
              onClick={scrollToWorks}
              className="inline-flex items-center gap-1.5 hover:text-[var(--fg)] transition cursor-pointer"
            >
              <span>SCROLL TO EXPLORE</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 2 — INTERACTIVE ARCHED DOORS (#works.doors) */}
      <section id="works" className="doors-surface relative -mt-8 pt-24 pb-0 overflow-hidden">
        <div className="shell">
          {/* Centered Section Title */}
          <h2 className="text-center text-[clamp(2rem,4.5vw,3.5rem)] font-bold tracking-[-0.035em] leading-[1.06] text-[var(--fg)]">
            Magic happens behind the doors
          </h2>

          {/* Wall Stage holding 4 Slim Doors + Ghosted Hover Spec Overlay (#dinfo) */}
          <div className="relative mx-auto mt-12 sm:mt-14 max-w-[820px]">
            {/* 4 Slim Arched Fluted Doors */}
            <div
              className={`grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-7 justify-items-center ${
                hoveredDoor ? 'doors-dimmed' : ''
              }`}
            >
              {CRAFT_DOORS.map((door) => {
                const isActive = hoveredDoor?.slug === door.slug;
                const isOpening = openingDoorSlug === door.slug;
                const nameParts = door.shortTitle.toUpperCase().split(' ');
                const plateTop = nameParts[0] ?? door.shortTitle.toUpperCase();
                const plateBottom = nameParts.slice(1).join(' ');

                return (
                  <button
                    key={door.slug}
                    type="button"
                    onMouseEnter={() => setHoveredDoor(door)}
                    onFocus={() => setHoveredDoor(door)}
                    onMouseLeave={() => setHoveredDoor(null)}
                    onClick={() => handleDoorClick(door)}
                    className={`door-card-wrap group relative w-full max-w-[162px] sm:max-w-[172px] flex flex-col items-center cursor-pointer focus:outline-none ${
                      isActive ? 'is-active' : ''
                    } ${isOpening ? 'is-opening' : ''}`}
                  >
                    {/* White Moulded Arch Door Casing */}
                    <div className="relative w-full aspect-[1/2.18] rounded-t-full bg-[#F6F4F0] dark:bg-[#343030] p-[9px] pb-0 shadow-[0_14px_30px_rgba(26,24,24,0.12)]">
                      {/* Bottom left/right white plinth blocks */}
                      <span className="pointer-events-none absolute -left-[2px] bottom-0 h-5 w-[13px] bg-[#F6F4F0] dark:bg-[#343030]" />
                      <span className="pointer-events-none absolute -right-[2px] bottom-0 h-5 w-[13px] bg-[#F6F4F0] dark:bg-[#343030]" />

                      {/* Door Recess Cavity */}
                      <div className="relative h-full w-full rounded-t-full bg-[#FAF8F5] dark:bg-[#141212] overflow-hidden shadow-[inset_2px_3px_10px_rgba(0,0,0,0.28)]">
                        {/* Swinging Slim Fluted Door Leaf */}
                        <div
                          style={{ backgroundColor: door.doorColor }}
                          className="door-panel door-flutes relative h-full w-full rounded-t-full border border-black/15 flex flex-col items-center justify-between pt-[26%] pb-5 px-3 shadow-[2px_0_10px_rgba(0,0,0,0.22)]"
                        >
                          {/* Brushed Brass 2-Line Nameplate with Corner Rivets */}
                          <div className="relative w-[82%] rounded-[2px] border border-[#96793D]/70 bg-gradient-to-br from-[#DEC07D] via-[#C6A15A] to-[#9E7D3F] py-1.5 px-2 text-center shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
                            <span className="absolute left-1 top-1 h-[3px] w-[3px] rounded-full bg-[#5A4419]" />
                            <span className="absolute right-1 top-1 h-[3px] w-[3px] rounded-full bg-[#5A4419]" />
                            <span className="absolute left-1 bottom-1 h-[3px] w-[3px] rounded-full bg-[#5A4419]" />
                            <span className="absolute right-1 bottom-1 h-[3px] w-[3px] rounded-full bg-[#5A4419]" />
                            <span className="block text-[9px] sm:text-[10px] font-mono-label font-semibold leading-[1.2] tracking-[0.12em] text-[#2A1F0B]">
                              {plateTop}
                              {plateBottom && (
                                <>
                                  <br />
                                  {plateBottom}
                                </>
                              )}
                            </span>
                          </div>

                          {/* Sculpted Brass Handle (Pointing Left) + Keyhole Below */}
                          <div className="relative w-full flex flex-col items-end pr-2.5 my-auto pt-6">
                            {/* Escutcheon Rose + Left-pointing Brass Lever */}
                            <div className="relative flex items-center">
                              <span className="h-[7px] w-7 -mr-1.5 rounded-full bg-gradient-to-b from-[#F1D58E] via-[#C9A65C] to-[#8C6D32] shadow-[0_2px_4px_rgba(0,0,0,0.4)]" />
                              <span className="h-3.5 w-3.5 rounded-full border border-[#8A6B2F] bg-gradient-to-br from-[#F2D893] to-[#9E7D3F] shadow" />
                            </div>
                            {/* Brass Keyhole */}
                            <div className="mt-2 mr-[3px] h-4 w-2 rounded-full border border-[#8A6B2F] bg-gradient-to-b from-[#E5C57B] to-[#9E7D3F] flex items-center justify-center shadow">
                              <span className="h-2 w-[2.5px] rounded-full bg-[#241B0A]" />
                            </div>
                          </div>

                          <div className="h-2" />
                        </div>
                      </div>
                    </div>

                    {/* Floating "Click to enter" Pill over Handle on Hover */}
                    {isActive && (
                      <span className="pointer-events-none absolute top-[57%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 whitespace-nowrap rounded-full bg-[#1A1818] text-[#E8E4E0] px-4 py-1.5 text-[11px] font-medium shadow-xl rv">
                        Click to enter
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Ghosted Wall Spec Overlay (#dinfo) appearing in faded area when hovering a door */}
            {hoveredDoor && (
              <div
                key={hoveredDoor.slug}
                id="dinfo"
                className={`pointer-events-none hidden sm:block absolute top-1/2 -translate-y-1/2 z-20 w-[330px] md:w-[370px] rv ${
                  hoveredDoor.number === '01' || hoveredDoor.number === '02'
                    ? hoveredDoor.number === '01'
                      ? 'left-[28%]'
                      : 'left-[53%]'
                    : hoveredDoor.number === '03'
                      ? 'left-[3%]'
                      : 'left-[26%]'
                }`}
              >
                <h3 className="text-3xl md:text-[2.1rem] font-bold tracking-tight leading-[1.04] text-[var(--fg)]">
                  {hoveredDoor.navLabel}
                </h3>
                <p className="mt-2.5 text-[11px] font-mono-label text-[var(--muted)] leading-relaxed">
                  {hoveredDoor.tagline}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {hoveredDoor.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[13px] font-medium text-[var(--fg)]">
                      <span className="mt-0.5 inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#6B5353] text-white">
                        <Check className="h-2.5 w-2.5 stroke-[3]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Mobile compact spec fallback */}
          {hoveredDoor && (
            <div className="sm:hidden mt-6 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5 rv">
              <div className="text-lg font-bold text-[var(--fg)]">{hoveredDoor.navLabel}</div>
              <p className="mt-1 text-[10px] font-mono-label text-[var(--muted)]">{hoveredDoor.tagline}</p>
              <ul className="mt-3 space-y-1.5">
                {hoveredDoor.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-[var(--fg)]">
                    <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#6B5353] text-white">
                      <Check className="h-2.5 w-2.5 stroke-[3]" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Continuous Crisp White Architectural Baseboard Molding across wall */}
        <div className="mt-0 h-3.5 w-full bg-[#F6F4F0] dark:bg-[#2C2828] border-t border-b border-[var(--line)] shadow-sm" />
      </section>

      {/* SECTION 3 — STORY TIMELINE (#about.story) */}
      <section id="about" className="story-surface relative py-20 lg:py-0 border-t border-[var(--line)]">
        <div className="shell grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left Sticky Odometer Clock Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-0 lg:h-[100svh] flex flex-col justify-center py-8">
            <div className="relative flex flex-col items-start">
              {/* Faint Concentric Clock Rings */}
              <div className="pointer-events-none absolute -left-10 -top-12 h-72 w-72 rounded-full border border-[var(--line)] opacity-60" />
              <div className="pointer-events-none absolute -left-2 -top-4 h-56 w-56 rounded-full border border-[var(--line)] opacity-45" />

              <div className="relative z-10 inline-flex items-center gap-2 text-xs font-mono-label text-[var(--muted)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--live-green)]" />
                <span>MY STORY</span>
              </div>

              <h2 className="relative z-10 mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[var(--fg)]">
                Let&apos;s go back in time.
              </h2>

              {/* Giant Rolling Odometer Year Digits */}
              <div
                aria-label={`Year ${activeChapter.year}`}
                className="relative z-10 mt-6 text-[clamp(4.2rem,9vw,7.5rem)] font-bold tracking-[-0.06em] leading-none text-[var(--fg)] tabular-nums"
              >
                {activeChapter.year.split('').map((digit, idx) => (
                  <OdometerDigit key={idx} digit={digit} delayMs={idx * 40} />
                ))}
              </div>

              <div className="relative z-10 mt-4 text-xs font-mono-label text-[var(--muted)]">
                {activeChapter.dateSpan}
              </div>

              {/* Rewind counter + progress bar */}
              <div className="relative z-10 mt-6 w-full max-w-xs space-y-2">
                <div className="flex items-center justify-between text-xs font-mono-label text-[var(--muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <RotateCcw className="h-3.5 w-3.5" />
                    TIMELINE
                  </span>
                  <span>
                    {String(activeChapterIdx + 1).padStart(2, '0')} / {String(STORY_CHAPTERS.length).padStart(2, '0')}
                  </span>
                </div>
                <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--surface)]">
                  <div
                    className="h-full rounded-full bg-[var(--fg)] transition-all duration-300"
                    style={{
                      width: `${((activeChapterIdx + 1) / STORY_CHAPTERS.length) * 100}%`,
                    }}
                  />
                </div>
              </div>

              <div className="relative z-10 mt-7 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="chip-pill inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[var(--fg)] cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print / Save Resume
                </button>
                <Link
                  to="/work"
                  className="chip-pill inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[var(--fg)]"
                >
                  All 8 Projects →
                </Link>
              </div>
            </div>
          </div>

          {/* Right Scrolling Chapters Column */}
          <div className="lg:col-span-7 relative lg:py-24">
            {/* Vertical Hairline Rail */}
            <div className="relative pl-7 sm:pl-10 border-l border-[var(--line)] space-y-12">
              {STORY_CHAPTERS.map((ch, idx) => {
                const isActive = idx === activeChapterIdx;
                return (
                  <div
                    key={ch.id}
                    ref={(el) => {
                      chapterRefs.current[idx] = el;
                    }}
                    className={`relative transition-all duration-500 ${
                      isActive ? 'opacity-100' : 'opacity-40 hover:opacity-80'
                    }`}
                  >
                    {/* Rail Marker Dot */}
                    <span
                      className={`absolute -left-[35px] sm:-left-[47px] top-1.5 h-3.5 w-3.5 rounded-full border-2 transition-all ${
                        isActive
                          ? 'border-[var(--fg)] bg-[var(--live-green)] scale-110 shadow-[0_0_12px_rgba(143,191,122,0.7)]'
                          : 'border-[var(--line)] bg-[var(--story-bg)]'
                      }`}
                    />

                    <div className="text-[11px] font-mono-label text-[var(--muted)]">{ch.dateSpan}</div>
                    <h3 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-[var(--fg)]">
                      {ch.title}
                    </h3>
                    <div className="mt-0.5 text-sm font-medium text-[var(--accent-deep)]">
                      {ch.organization} · {ch.location}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--fg)]/85">{ch.summary}</p>
                    {ch.bullets.length > 0 && (
                      <ul className="mt-2.5 space-y-1 text-xs leading-relaxed text-[var(--muted)] list-disc pl-4">
                        {ch.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Technical Skills, Certifications & Languages Editorial Bento */}
            <div className="mt-16 pt-12 border-t border-[var(--line)] space-y-8">
              <div>
                <div className="text-[11px] font-mono-label text-[var(--muted)]">TECHNICAL STACK</div>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {SKILL_GROUPS.map((g) => (
                    <div
                      key={g.category}
                      className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-4"
                    >
                      <div className="text-xs font-bold text-[var(--fg)]">{g.category}</div>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {g.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-[var(--line)] bg-[var(--background)] px-2.5 py-0.5 text-[11px] text-[var(--fg)]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5">
                  <div className="text-[11px] font-mono-label text-[var(--muted)]">CERTIFICATIONS</div>
                  <ul className="mt-3 space-y-2 text-xs text-[var(--fg)]">
                    {CERTIFICATIONS.map((c) => (
                      <li key={c.title} className="flex justify-between gap-2 border-b border-[var(--line)]/60 pb-1.5 last:border-0">
                        <span>{c.title}</span>
                        <span className="font-mono-label text-[10px] text-[var(--muted)] shrink-0">{c.issuer}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5">
                  <div className="text-[11px] font-mono-label text-[var(--muted)]">LANGUAGES</div>
                  <div className="mt-3 space-y-2">
                    {LANGUAGES.map((l) => (
                      <div key={l.name} className="flex justify-between text-xs border-b border-[var(--line)]/60 pb-1.5 last:border-0">
                        <span className="font-semibold text-[var(--fg)]">{l.name}</span>
                        <span className="font-mono-label text-[var(--muted)]">{l.level}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Compact Shipped Projects Index (Resume + GitHub) */}
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono-label text-[var(--muted)]">
                    SHIPPED WORK ({PROJECTS.length} REPOS &amp; BUILDS)
                  </span>
                  <Link to="/work" className="text-xs font-semibold text-[var(--fg)] underline underline-offset-4">
                    Open Sticky Stack View →
                  </Link>
                </div>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {PROJECTS.map((proj) => (
                    <div
                      key={proj.id}
                      onClick={() => setSelectedProject(proj)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedProject(proj);
                        }
                      }}
                      className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-4 hover:border-[var(--fg)]/40 transition cursor-pointer flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between text-[10px] font-mono-label text-[var(--muted)]">
                          <span>{proj.impactMetric}</span>
                          <span>{proj.year}</span>
                        </div>
                        <div className="mt-1 text-sm font-bold text-[var(--fg)]">{proj.title}</div>
                        <div className="text-xs text-[var(--muted)] line-clamp-1">{proj.subtitle}</div>
                      </div>
                      <div className="mt-3 flex items-center gap-3 text-[11px] font-medium">
                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 text-[var(--fg)] underline"
                          >
                            Live <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 text-[var(--muted)] hover:text-[var(--fg)]"
                        >
                          <Github className="h-3 w-3" /> GitHub
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </main>
  );
};
