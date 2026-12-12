import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Github,
  Linkedin,
  MapPin,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToSection = (sectionId: string) => {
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
    `text-sm font-medium transition-colors duration-200 ${
      active
        ? 'text-cyan-700 dark:text-[#22D3EE]'
        : 'text-slate-600 hover:text-slate-900 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl dark:border-[#1F2937]/90 dark:bg-[#0B0F19]/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Monogram + Brand */}
        <Link
          to="/"
          onClick={() => {
            setMobileOpen(false);
            if (location.pathname === '/') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/15 to-emerald-500/15 font-mono text-xs font-bold tracking-wider text-cyan-700 shadow-sm transition-transform duration-200 group-hover:scale-105 dark:border-[#22D3EE]/35 dark:text-[#22D3EE]">
            {portfolioData.profile.monogram}
          </span>
          <span className="font-mono text-xs font-semibold tracking-[0.16em] text-slate-900 dark:text-[#F8FAFC] sm:text-sm">
            {portfolioData.profile.shortName}
          </span>
        </Link>

        {/* Center: Navigation Links (Desktop) */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          <Link
            to="/research"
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

        {/* Right: Location Pill, Theme Toggle, Socials, CTA */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <span className="hidden items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100/80 px-3 py-1 font-mono text-[11px] text-slate-600 dark:border-[#1F2937] dark:bg-[#111827] dark:text-[#94A3B8] xl:inline-flex">
            <MapPin className="h-3 w-3 text-emerald-600 dark:text-[#10B981]" />
            {portfolioData.profile.location}
          </span>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-cyan-500/40 hover:text-cyan-700 dark:border-[#1F2937] dark:bg-[#111827] dark:text-[#94A3B8] dark:hover:border-[#22D3EE]/40 dark:hover:text-[#22D3EE]"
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
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-cyan-500/40 hover:text-cyan-700 dark:border-[#1F2937] dark:bg-[#111827] dark:text-[#94A3B8] dark:hover:border-[#22D3EE]/40 dark:hover:text-[#22D3EE]"
          >
            <Github className="h-4 w-4" />
          </a>

          <a
            href={portfolioData.profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-cyan-500/40 hover:text-cyan-700 dark:border-[#1F2937] dark:bg-[#111827] dark:text-[#94A3B8] dark:hover:border-[#22D3EE]/40 dark:hover:text-[#22D3EE]"
          >
            <Linkedin className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => scrollToSection('contact')}
            className="ml-1 rounded-lg bg-cyan-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-cyan-700 dark:bg-[#22D3EE] dark:text-[#0B0F19] dark:hover:bg-[#38BDF8]"
          >
            Get in Touch
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 dark:border-[#1F2937] dark:bg-[#111827] dark:text-[#94A3B8]"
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
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 dark:border-[#1F2937] dark:bg-[#111827] dark:text-[#F8FAFC]"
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
            className="overflow-hidden border-t border-slate-200 bg-white/95 backdrop-blur-xl dark:border-[#1F2937] dark:bg-[#0B0F19]/95 lg:hidden"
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

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-3 dark:border-[#1F2937]">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-600 dark:text-[#94A3B8]">
                  <MapPin className="h-3.5 w-3.5 text-emerald-600 dark:text-[#10B981]" />
                  {portfolioData.profile.location}
                </span>

                <div className="flex items-center gap-2">
                  <a
                    href={portfolioData.profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 dark:border-[#1F2937] dark:text-[#94A3B8]"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                  <a
                    href={portfolioData.profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 dark:border-[#1F2937] dark:text-[#94A3B8]"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => scrollToSection('contact')}
                    className="rounded-lg bg-cyan-600 px-3.5 py-2 text-xs font-semibold text-white dark:bg-[#22D3EE] dark:text-[#0B0F19]"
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
