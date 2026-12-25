import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Calendar, Search, Users } from 'lucide-react';
import ResearchVisual3D from '../components/ResearchVisual3D';
import SpotlightCard from '../components/SpotlightCard';
import { researchPapers, type ResearchCategory } from '../data/research';

const CATEGORIES: Array<'All' | ResearchCategory> = [
  'All',
  'Speech AI',
  'Health AI',
  'Systems & ML',
];

export default function ResearchIndex() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | ResearchCategory
  >('All');

  const filteredPapers = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return researchPapers.filter((paper) => {
      const matchesCategory =
        selectedCategory === 'All' || paper.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      return (
        paper.title.toLowerCase().includes(normalizedQuery) ||
        paper.abstract.toLowerCase().includes(normalizedQuery) ||
        paper.tags.some((t) => t.toLowerCase().includes(normalizedQuery)) ||
        paper.category.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [query, selectedCategory]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-3xl"
      >
        <p className="eyebrow">ARCHIVE / AI RESEARCH &amp; PUBLICATIONS</p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.03em] text-slate-900 dark:text-[#F8FAFC] sm:text-5xl">
          Research{' '}
          <span className="font-editorial-italic text-gradient-brand text-[1.1em]">
            Library
          </span>
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Preprints, conceptual frameworks, and applied machine learning studies exploring human-centered speech synthesis, pediatric assistive communication, precision health AI, and scalable ML systems.
        </p>
      </motion.div>

      {/* Search & Category Filters */}
      <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search papers, topics, or tags..."
            aria-label="Search research papers"
            className="w-full rounded-xl border border-slate-200 bg-white/90 py-2.5 pl-10 pr-4 text-sm text-slate-900 backdrop-blur-sm placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 dark:border-[#1F2937] dark:bg-[#111827]/90 dark:text-[#F8FAFC] dark:focus:border-[#22D3EE]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-1.5 font-mono text-xs font-semibold transition-all ${
                  active
                    ? 'bg-gradient-to-r from-cyan-600 to-emerald-600 text-white shadow-sm dark:from-[#22D3EE] dark:to-[#10B981] dark:text-[#0B0F19]'
                    : 'border border-slate-200 bg-white/85 text-slate-600 hover:border-cyan-500/40 hover:text-cyan-700 dark:border-[#1F2937] dark:bg-[#111827]/85 dark:text-[#94A3B8] dark:hover:border-[#22D3EE]/40 dark:hover:text-[#22D3EE]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Paper Cards with Live Procedural 3D Visuals */}
      <div className="mt-10 space-y-6">
        {filteredPapers.length === 0 ? (
          <div className="surface-card p-10 text-center">
            <BookOpen className="mx-auto h-8 w-8 text-slate-400" />
            <h2 className="mt-3 text-base font-semibold text-slate-900 dark:text-[#F8FAFC]">
              No matching papers found
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-[#94A3B8]">
              Try clearing your search query or selecting a different research category.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('All');
              }}
              className="mt-4 rounded-lg border border-cyan-500/40 px-4 py-2 font-mono text-xs font-semibold text-cyan-700 dark:text-[#22D3EE]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filteredPapers.map((paper, idx) => (
            <motion.div
              key={paper.slug}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
            >
              <SpotlightCard enableTilt={false} className="p-5 sm:p-7">
                <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                  {/* Live 3D Visual Banner */}
                  <div className="lg:col-span-4">
                    <Link to={`/research/${paper.slug}`} className="block">
                      <ResearchVisual3D
                        category={paper.category}
                        heightClass="h-44 lg:h-56"
                      />
                    </Link>
                  </div>

                  {/* Content */}
                  <div className="lg:col-span-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-cyan-800 dark:border-[#22D3EE]/30 dark:text-[#22D3EE]">
                        <BookOpen className="h-3.5 w-3.5" />
                        {paper.badgeText}
                      </span>

                      <div className="flex items-center gap-4 font-mono text-xs text-slate-500 dark:text-[#94A3B8]">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" />
                          {paper.date}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Users className="h-3.5 w-3.5" />
                          {paper.authors.join(', ')}
                        </span>
                      </div>
                    </div>

                    <h2 className="mt-4 text-xl font-bold leading-snug text-slate-900 dark:text-[#F8FAFC] sm:text-2xl">
                      <Link
                        to={`/research/${paper.slug}`}
                        className="transition-colors hover:text-cyan-700 dark:hover:text-[#22D3EE]"
                      >
                        {paper.title}
                      </Link>
                    </h2>

                    <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {paper.abstract}
                    </p>

                    <div className="mt-5 flex flex-col items-start justify-between gap-4 border-t border-slate-200/80 pt-4 dark:border-[#1F2937] sm:flex-row sm:items-center">
                      <div className="flex flex-wrap gap-1.5">
                        {paper.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-[#1F2937] dark:bg-[#0B0F19] dark:text-[#94A3B8]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <Link
                        to={`/research/${paper.slug}`}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-600 to-emerald-600 px-4 py-2.5 font-mono text-xs font-semibold text-white transition-all hover:brightness-110 dark:from-[#22D3EE] dark:to-[#10B981] dark:text-[#0B0F19]"
                      >
                        Read Paper
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
