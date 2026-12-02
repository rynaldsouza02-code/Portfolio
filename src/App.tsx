import React, { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { Preloader } from './components/Preloader';
import { PullCordTheme } from './components/PullCordTheme';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HireModal } from './components/HireModal';
import { HoloAbilityModal } from './components/HoloAbilityModal';
import { HomePage } from './pages/HomePage';
import { CraftPage } from './pages/CraftPage';
import { WorkPage } from './pages/WorkPage';

const AppShell: React.FC = () => {
  const location = useLocation();
  const [hireOpen, setHireOpen] = useState(false);
  const [abilityOpen, setAbilityOpen] = useState(false);

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('rynal-mode');
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const mode = darkMode ? 'dark' : 'light';
    document.documentElement.setAttribute('data-mode', mode);
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem('rynal-mode', mode);
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

  const toggleThemeWithViewTransition = () => {
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    if (typeof doc.startViewTransition === 'function') {
      doc.startViewTransition(() => setDarkMode((prev) => !prev));
    } else {
      setDarkMode((prev) => !prev);
    }
  };

  // Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  // Route scroll behavior (preserve #works or /my-story target)
  useEffect(() => {
    if (location.hash === '#works') {
      setTimeout(() => {
        document.getElementById('works')?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }
    if (location.pathname !== '/my-story') {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--fg)] transition-colors duration-300">
      <Preloader />
      <Navbar onOpenHireModal={() => setHireOpen(true)} />
      <PullCordTheme darkMode={darkMode} onToggle={toggleThemeWithViewTransition} />

      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route
          path="/home"
          element={
            <HomePage
              onOpenHireModal={() => setHireOpen(true)}
              onOpenAbilityCard={() => setAbilityOpen(true)}
            />
          }
        />
        <Route
          path="/my-story"
          element={
            <HomePage
              initialSection="about"
              onOpenHireModal={() => setHireOpen(true)}
              onOpenAbilityCard={() => setAbilityOpen(true)}
            />
          }
        />
        <Route path="/web-developer" element={<CraftPage slug="web-developer" />} />
        <Route path="/ai-engineer" element={<CraftPage slug="ai-engineer" />} />
        <Route path="/ui-ux" element={<CraftPage slug="ui-ux" />} />
        <Route path="/cloud-apis" element={<CraftPage slug="cloud-apis" />} />
        <Route path="/work" element={<WorkPage />} />
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>

      <Footer onOpenHireModal={() => setHireOpen(true)} />
      <HireModal open={hireOpen} onClose={() => setHireOpen(false)} />
      <HoloAbilityModal open={abilityOpen} onClose={() => setAbilityOpen(false)} />
    </div>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
