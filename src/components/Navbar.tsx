import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { CRAFT_DOORS } from '../data/portfolioData';

interface NavbarProps {
  onOpenHireModal: () => void;
}

function formatLocalClock(date: Date): string {
  const timeStr = date
    .toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
    .replace(' ', '')
    .toLowerCase();
  const day = date.getDate();
  const month = date.toLocaleString('en-US', { month: 'long' });
  const year = date.getFullYear();
  return `Local time  ${timeStr}  •  ${day} ${month}, ${year}`;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenHireModal }) => {
  const [stuck, setStuck] = useState(false);
  const [away, setAway] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [clockText, setClockText] = useState(() => formatLocalClock(new Date()));
  const lastScrollY = useRef(0);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const id = setInterval(() => {
      setClockText(formatLocalClock(new Date()));
    }, 15000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setStuck(y > 28);
      if (y > 240 && y > lastScrollY.current + 8) {
        setAway(true);
      } else if (y < lastScrollY.current - 6 || y < 180) {
        setAway(false);
      }
      lastScrollY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `nav-spring text-[15px] font-medium whitespace-nowrap ${
      isActive
        ? 'text-[var(--fg)] underline underline-offset-8 decoration-1'
        : 'text-[var(--muted)] opacity-85 hover:opacity-100 hover:text-[var(--fg)]'
    }`;

  const goStory = (e: React.MouseEvent) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname === '/home' || location.pathname === '/') {
      const el = document.getElementById('about');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        window.history.pushState(null, '', '/my-story');
        return;
      }
    }
    navigate('/my-story');
  };

  return (
    <header
      className={`hdr fixed top-0 left-0 right-0 z-50 ${stuck ? 'stuck' : ''} ${away && !mobileOpen ? 'away' : ''}`}
    >
      <div className="shell flex h-[72px] items-center justify-between gap-4 pr-14 sm:pr-20">
        {/* Left: 7 Clean Text Nav Links (>= 1180px) */}
        <nav className="hidden xl:flex items-center gap-[1.4rem]" aria-label="Primary">
          <NavLink to="/home" className={navLinkClass}>
            Home
          </NavLink>
          {CRAFT_DOORS.map((door) => (
            <NavLink key={door.slug} to={door.route} className={navLinkClass}>
              {door.navLabel}
            </NavLink>
          ))}
          <a
            href="/my-story"
            onClick={goStory}
            className={`text-[15px] font-medium transition-colors whitespace-nowrap ${
              location.pathname === '/my-story'
                ? 'text-[var(--fg)] underline underline-offset-8 decoration-1'
                : 'text-[var(--muted)] hover:text-[var(--fg)]'
            }`}
          >
            My story
          </a>
          <button
            type="button"
            onClick={onOpenHireModal}
            className="text-[15px] font-medium text-[var(--muted)] hover:text-[var(--fg)] transition-colors whitespace-nowrap cursor-pointer"
          >
            Contact
          </button>
        </nav>

        {/* Mobile/Tablet Menu Pill */}
        <div className="flex xl:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle Menu"
            className="chip-pill inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[var(--fg)]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            <span>Menu</span>
          </button>
          <Link to="/work" className="chip-pill px-3.5 py-2 text-xs font-medium text-[var(--fg)]">
            Projects (8)
          </Link>
        </div>

        {/* Right: Local Time Chip */}
        <div className="chip-pill hidden sm:inline-flex items-center gap-2 px-4 py-1.5 text-xs font-medium text-[var(--fg)] whitespace-nowrap">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--live-green)]" />
          <span>{clockText}</span>
        </div>
      </div>

      {/* Responsive Dropdown Menu */}
      {mobileOpen && (
        <div className="shell xl:hidden pb-4">
          <div className="rounded-3xl border border-[var(--line)] bg-[var(--panel)] p-5 shadow-xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <Link
                to="/home"
                className="rounded-2xl px-4 py-2.5 text-sm font-medium text-[var(--fg)] hover:bg-[var(--surface)]"
              >
                Home
              </Link>
              {CRAFT_DOORS.map((door) => (
                <Link
                  key={door.slug}
                  to={door.route}
                  className="rounded-2xl px-4 py-2.5 text-sm font-medium text-[var(--fg)] hover:bg-[var(--surface)]"
                >
                  {door.navLabel}
                </Link>
              ))}
              <a
                href="/my-story"
                onClick={goStory}
                className="rounded-2xl px-4 py-2.5 text-sm font-medium text-[var(--fg)] hover:bg-[var(--surface)]"
              >
                My story
              </a>
              <Link
                to="/work"
                className="rounded-2xl px-4 py-2.5 text-sm font-medium text-[var(--fg)] hover:bg-[var(--surface)]"
              >
                All Work (8 Projects)
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenHireModal();
                }}
                className="rounded-2xl px-4 py-2.5 text-left text-sm font-semibold text-[var(--accent-deep)] hover:bg-[var(--surface)]"
              >
                Contact / Hire me
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
