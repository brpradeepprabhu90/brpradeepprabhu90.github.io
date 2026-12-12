import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white/70 dark:border-[#1F2937] dark:bg-[#0B0F19]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 font-mono text-xs font-bold text-cyan-700 dark:border-[#22D3EE]/35 dark:text-[#22D3EE]">
                {portfolioData.profile.monogram}
              </span>
              <span className="font-mono text-xs font-semibold tracking-[0.14em] text-slate-900 dark:text-[#F8FAFC]">
                {portfolioData.profile.name.toUpperCase()}
              </span>
            </div>
            <p className="mt-2 flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-[#94A3B8]">
              <MapPin className="h-3.5 w-3.5 text-emerald-600 dark:text-[#10B981]" />
              {portfolioData.profile.fullLocation}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm text-slate-600 dark:text-[#94A3B8]">
            <Link
              to="/"
              className="transition-colors hover:text-cyan-700 dark:hover:text-[#22D3EE]"
            >
              Home
            </Link>
            <Link
              to="/research"
              className="transition-colors hover:text-cyan-700 dark:hover:text-[#22D3EE]"
            >
              Research
            </Link>
            <Link
              to="/testimonials"
              className="transition-colors hover:text-cyan-700 dark:hover:text-[#22D3EE]"
            >
              Testimonials
            </Link>
            <a
              href={`mailto:${portfolioData.profile.email}`}
              aria-label="Email"
              className="transition-colors hover:text-cyan-700 dark:hover:text-[#22D3EE]"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={portfolioData.profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="transition-colors hover:text-cyan-700 dark:hover:text-[#22D3EE]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={portfolioData.profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="transition-colors hover:text-cyan-700 dark:hover:text-[#22D3EE]"
            >
              <Github className="h-4 w-4" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
