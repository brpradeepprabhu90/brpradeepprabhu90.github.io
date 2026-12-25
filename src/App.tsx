import { Suspense, lazy, useEffect, useState } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { SoundProvider } from './context/SoundContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollProgressBar from './components/ScrollProgressBar';
import CursorGlow from './components/CursorGlow';
import FilmGrainOverlay from './components/FilmGrainOverlay';
import CommandPalette from './components/CommandPalette';
import type { GlobeMode } from './components/NeuralGlobeCanvas';
import Home from './pages/Home';
import ResearchIndex from './pages/ResearchIndex';
import ResearchDetail from './pages/ResearchDetail';
import Testimonials from './pages/Testimonials';

const AmbientFieldCanvas = lazy(
  () => import('./components/AmbientFieldCanvas')
);

function ScrollToTop() {
  const { pathname, state } = useLocation();

  useEffect(() => {
    const navState = state as { scrollTo?: string } | null;
    if (!navState?.scrollTo) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname, state]);

  return null;
}

export default function App() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [globeMode, setGlobeMode] = useState<GlobeMode>('neural');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <ThemeProvider>
      <SoundProvider>
        <HashRouter>
          <ScrollToTop />
          <ScrollProgressBar />
          <CursorGlow />
          <FilmGrainOverlay />
          <Suspense fallback={null}>
            <AmbientFieldCanvas />
          </Suspense>

          <div className="relative z-10 flex min-h-screen flex-col text-[#0A0E17] dark:text-[#F8FAFC]">
            <Navbar onOpenCommand={() => setCommandOpen(true)} />
            <main className="flex-1">
              <Routes>
                <Route
                  path="/"
                  element={
                    <Home
                      globeMode={globeMode}
                      onGlobeModeChange={setGlobeMode}
                    />
                  }
                />
                <Route path="/research" element={<ResearchIndex />} />
                <Route path="/research/:slug" element={<ResearchDetail />} />
                <Route path="/testimonials" element={<Testimonials />} />
                <Route
                  path="*"
                  element={
                    <Home
                      globeMode={globeMode}
                      onGlobeModeChange={setGlobeMode}
                    />
                  }
                />
              </Routes>
            </main>
            <Footer />
          </div>

          <CommandPalette
            open={commandOpen}
            onClose={() => setCommandOpen(false)}
            onSelectGlobeMode={setGlobeMode}
          />
        </HashRouter>
      </SoundProvider>
    </ThemeProvider>
  );
}
