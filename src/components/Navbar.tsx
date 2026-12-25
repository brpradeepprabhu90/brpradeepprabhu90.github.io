import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Command,
  Github,
  Linkedin,
  MapPin,
  Menu,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
import { useSound } from '../context/SoundContext';

interface NavbarProps {
  onOpenCommand?: () => void;
}

export default function Navbar({ onOpenCommand }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const { enabled: soundEnabled, toggleSound, playTick } = useSound();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const scrollToSection = (sectionId: string) => {
    playTick();
    setMobileOpen(false);
    if (location.pathname === '/') {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      navigate('/', { state: { scrollTo: sectionId } });
    }
  };

  const navLinkClass = (active: boolean) =>
    `text-[13px] font-medium tracking-wide transition-colors duration-200 ${
      active
        ? 'text-cyan-700 dark:text-[#22D3EE]'
        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-[#F8FAFC]'
    }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'hairline-rule border-b bg-[#F6F7F9]/90 backdrop-blur-xl dark:bg-[#050811]/90'
          : 'border-b border-transparent bg-[#F6F7F9]/0 dark:bg-[#050811]/0'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Monogram + Wordmark */}
        <Link
          to="/"
          onClick={() => {
            playTick();
            setMobileOpen(false);
            if (location.pathname === '/') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-500/35 bg-gradient-to-br from-cyan-500/15 via-emerald-500/15 to-indigo-500/15 font-mono text-xs font-bold tracking-wider text-cyan-700 shadow-sm transition-transform duration-200 group-hover:scale-105 group-hover:shadow-glow-cyan dark:border-[#22D3EE]/35 dark:text-[#22D3EE]">
            {portfolioData.profile.monogram}
          </span>
          <span className="font-mono text-xs font-semibold tracking-[0.18em] text-slate-900 dark:text-[#F8FAFC] sm:text-[13px]">
            {portfolioData.profile.shortName}
          </span>
        </Link>

        {/* Center: Minimal Navigation Pill (Desktop) */}
        <nav
          className="hairline-rule hidden items-center gap-6 rounded-full border bg-white/70 px-5 py-2 backdrop-blur-xl dark:bg-[#0C1220]/70 lg:flex"
          aria-label="Primary"
        >
          <Link
            to="/research"
            onClick={() => playTick()}
            className={navLinkClass(location.pathname.startsWith('/research'))}
          >
            Research
          </Link>
          <button
            type="button"
            onClick={() => scrollToSection('experience')}
            className={navLinkClass(false)}
          >
            Experience
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('credentials')}
            className={navLinkClass(false)}
          >
            Credentials
          </button>
          <Link
            to="/testimonials"
            onClick={() => playTick()}
            className={navLinkClass(location.pathname === '/testimonials')}
          >
            Testimonials
          </Link>
          <button
            type="button"
            onClick={() => scrollToSection('contact')}
            className={navLinkClass(false)}
          >
            Contact
          </button>
        </nav>

        {/* Right: Audio, Command, Theme, Socials, CTA */}
        <div className="hidden items-center gap-1.5 lg:flex">
          <button
            type="button"
            onClick={toggleSound}
            title={soundEnabled ? 'Mute subtle UI sound' : 'Enable subtle harmonic UI sound'}
            aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}
            aria-pressed={soundEnabled}
            className={`hairline-rule flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
              soundEnabled
                ? 'border-cyan-500/45 bg-cyan-500/15 text-cyan-700 dark:border-[#22D3EE]/45 dark:text-[#22D3EE]'
                : 'bg-white/70 text-slate-600 hover:border-cyan-500/40 hover:text-cyan-700 dark:bg-[#0C1220]/75 dark:text-slate-400 dark:hover:border-[#22D3EE]/40 dark:hover:text-[#22D3EE]'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4" />
            )}
          </button>

          {onOpenCommand && (
            <button
              type="button"
              onClick={() => {
                playTick();
                onOpenCommand();
              }}
              aria-label="Open command palette"
              className="hairline-rule inline-flex h-9 items-center gap-1 rounded-lg border bg-white/70 px-2.5 font-mono text-[11px] font-medium text-slate-600 transition-colors hover:border-cyan-500/40 hover:text-cyan-700 dark:bg-[#0C1220]/75 dark:text-slate-300 dark:hover:border-[#22D3EE]/40 dark:hover:text-[#22D3EE]"
            >
              <Command className="h-3.5 w-3.5" />
              <span>K</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              playTick();
              toggleTheme();
            }}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="hairline-rule flex h-9 w-9 items-center justify-center rounded-lg border bg-white/70 text-slate-700 transition-colors hover:border-cyan-500/40 hover:text-cyan-700 dark:bg-[#0C1220]/75 dark:text-slate-400 dark:hover:border-[#22D3EE]/40 dark:hover:text-[#22D3EE]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <a
            href={portfolioData.profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="hairline-rule flex h-9 w-9 items-center justify-center rounded-lg border bg-white/70 text-slate-700 transition-colors hover:border-cyan-500/40 hover:text-cyan-700 dark:bg-[#0C1220]/75 dark:text-slate-400 dark:hover:border-[#22D3EE]/40 dark:hover:text-[#22D3EE]"
          >
            <Github className="h-4 w-4" />
          </a>

          <a
            href={portfolioData.profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="hairline-rule flex h-9 w-9 items-center justify-center rounded-lg border bg-white/70 text-slate-700 transition-colors hover:border-cyan-500/40 hover:text-cyan-700 dark:bg-[#0C1220]/75 dark:text-slate-400 dark:hover:border-[#22D3EE]/40 dark:hover:text-[#22D3EE]"
          >
            <Linkedin className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => scrollToSection('contact')}
            className="ml-1 rounded-full bg-gradient-to-r from-cyan-600 to-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:brightness-110 dark:from-[#22D3EE] dark:to-[#10B981] dark:text-[#050811]"
          >
            Get in Touch
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          {onOpenCommand && (
            <button
              type="button"
              onClick={onOpenCommand}
              aria-label="Open quick jump menu"
              className="hairline-rule flex h-9 w-9 items-center justify-center rounded-lg border bg-white/80 text-slate-700 dark:bg-[#0C1220]/80 dark:text-slate-300"
            >
              <Command className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="hairline-rule flex h-9 w-9 items-center justify-center rounded-lg border bg-white/80 text-slate-700 dark:bg-[#0C1220]/80 dark:text-slate-300"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="hairline-rule flex h-9 w-9 items-center justify-center rounded-lg border bg-white/80 text-slate-700 dark:bg-[#0C1220]/80 dark:text-[#F8FAFC]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="hairline-rule overflow-hidden border-t bg-[#F6F7F9]/95 backdrop-blur-2xl dark:bg-[#050811]/95 lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
              <Link
                to="/research"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-100 dark:text-[#F8FAFC] dark:hover:bg-[#111827]"
              >
                Research
              </Link>
              <button
                type="button"
                onClick={() => scrollToSection('experience')}
                className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-800 hover:bg-slate-100 dark:text-[#F8FAFC] dark:hover:bg-[#111827]"
              >
                Experience
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('credentials')}
                className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-800 hover:bg-slate-100 dark:text-[#F8FAFC] dark:hover:bg-[#111827]"
              >
                Credentials
              </button>
              <Link
                to="/testimonials"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-100 dark:text-[#F8FAFC] dark:hover:bg-[#111827]"
              >
                Testimonials
              </Link>
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-800 hover:bg-slate-100 dark:text-[#F8FAFC] dark:hover:bg-[#111827]"
              >
                Contact
              </button>

              <div className="hairline-rule mt-3 flex flex-wrap items-center justify-between gap-3 border-t pt-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-600 dark:text-slate-400">
                  <MapPin className="h-3.5 w-3.5 text-emerald-600 dark:text-[#10B981]" />
                  {portfolioData.profile.location}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleSound}
                    aria-label="Toggle UI sound"
                    className="hairline-rule flex h-9 w-9 items-center justify-center rounded-lg border text-slate-700 dark:text-slate-300"
                  >
                    {soundEnabled ? (
                      <Volume2 className="h-4 w-4 text-cyan-600 dark:text-[#22D3EE]" />
                    ) : (
                      <VolumeX className="h-4 w-4" />
                    )}
                  </button>
                  <a
                    href={portfolioData.profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="hairline-rule flex h-9 w-9 items-center justify-center rounded-lg border text-slate-700 dark:text-slate-300"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                  <a
                    href={portfolioData.profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="hairline-rule flex h-9 w-9 items-center justify-center rounded-lg border text-slate-700 dark:text-slate-300"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => scrollToSection('contact')}
                    className="rounded-full bg-gradient-to-r from-cyan-600 to-emerald-600 px-3.5 py-2 text-xs font-semibold text-white dark:from-[#22D3EE] dark:to-[#10B981] dark:text-[#050811]"
                  >
                    Get in Touch
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
