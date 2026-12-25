import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BadgeCheck, ExternalLink, Linkedin, Quote } from 'lucide-react';
import SpotlightCard from '../components/SpotlightCard';
import { portfolioData } from '../data/portfolio';
import {
  testimonials,
  type Testimonial,
  type TestimonialCategory,
} from '../data/testimonials';

const FILTER_CATEGORIES: Array<'All' | TestimonialCategory> = [
  'All',
  'Leadership',
  'Architecture',
  'AI & Research',
];

function renderHighlightedQuote(quote: string, highlight: string) {
  if (!highlight || !quote.includes(highlight)) {
    return quote;
  }
  const [before, ...rest] = quote.split(highlight);
  const after = rest.join(highlight);
  return (
    <>
      {before}
      <mark className="rounded bg-cyan-500/15 px-1 py-0.5 font-medium text-slate-900 dark:bg-[#22D3EE]/15 dark:text-[#F8FAFC]">
        {highlight}
      </mark>
      {after}
    </>
  );
}

export default function Testimonials() {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | TestimonialCategory
  >('All');

  const featuredTestimonial = useMemo(
    () => testimonials.find((t) => t.featured),
    []
  );

  const filteredGridTestimonials = useMemo(() => {
    return testimonials.filter((item) => {
      if (selectedCategory === 'All') {
        return !item.featured;
      }
      return item.category === selectedCategory;
    });
  }, [selectedCategory]);

  const showFeaturedSpotlight =
    featuredTestimonial &&
    (selectedCategory === 'All' ||
      featuredTestimonial.category === selectedCategory);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-3xl"
      >
        <p className="eyebrow">VOICES / PEER &amp; LEADERSHIP ENDORSEMENTS</p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.03em] text-slate-900 dark:text-[#F8FAFC] sm:text-5xl">
          Kind{' '}
          <span className="font-editorial-italic text-gradient-brand text-[1.1em]">
            Words
          </span>
        </h1>
        <p className="mt-3 font-mono text-xs text-slate-500 dark:text-[#94A3B8] sm:text-sm">
          Colleagues across Publix, Infosys, Robosoft &amp; Academic Research
        </p>
      </motion.div>

      {/* Interactive Category Filter Pills */}
      <div className="mt-8 flex flex-wrap items-center gap-2.5">
        {FILTER_CATEGORIES.map((category) => {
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

      {/* Featured Spotlight Card */}
      {showFeaturedSpotlight && featuredTestimonial && (
        <motion.section
          layout
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-10 rounded-3xl bg-gradient-to-r from-cyan-500/45 via-emerald-500/40 to-indigo-500/45 p-[1px] shadow-xl shadow-cyan-500/5"
        >
          <div className="grid gap-8 rounded-[23px] bg-white/95 p-7 backdrop-blur-md dark:bg-[#111827]/95 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-700 dark:border-[#10B981]/30 dark:text-[#10B981]">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  Verified on LinkedIn
                </span>
                <span className="rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-cyan-700 dark:border-[#22D3EE]/25 dark:text-[#22D3EE]">
                  FEATURED • {featuredTestimonial.category.toUpperCase()}
                </span>
              </div>

              <blockquote className="mt-5 text-base leading-relaxed text-slate-700 dark:text-slate-200 sm:text-lg">
                “
                {renderHighlightedQuote(
                  featuredTestimonial.quote,
                  featuredTestimonial.highlight
                )}
                ”
              </blockquote>
            </div>

            <div className="flex flex-col justify-between gap-5 border-t border-slate-200/80 pt-6 dark:border-[#1F2937] lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/15 to-emerald-500/15 font-mono text-sm font-bold text-cyan-700 dark:border-[#22D3EE]/35 dark:text-[#22D3EE]">
                  {featuredTestimonial.avatarInitials}
                </div>
                <div>
                  <div className="text-base font-bold text-slate-900 dark:text-[#F8FAFC]">
                    {featuredTestimonial.author}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-[#94A3B8]">
                    {featuredTestimonial.role}
                  </div>
                  <div className="font-mono text-xs font-semibold text-cyan-700 dark:text-[#22D3EE]">
                    {featuredTestimonial.company}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-[#94A3B8]">
                <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-[11px] dark:bg-[#0B0F19]">
                  {featuredTestimonial.relationship}
                </span>
                <a
                  href={featuredTestimonial.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${featuredTestimonial.author} on LinkedIn`}
                  className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-cyan-700 hover:underline dark:text-[#22D3EE]"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </motion.section>
      )}

      {/* Responsive Spotlight Card Grid */}
      <motion.div
        layout
        className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filteredGridTestimonials
            .filter(
              (item: Testimonial) =>
                !(showFeaturedSpotlight && item.id === featuredTestimonial?.id)
            )
            .map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
              >
                <SpotlightCard className="h-full p-6">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <Quote className="h-5 w-5 text-cyan-600/60 dark:text-[#22D3EE]/60" />
                        <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-slate-600 dark:border-[#1F2937] dark:bg-[#0B0F19] dark:text-[#94A3B8]">
                          {item.category}
                        </span>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        “{renderHighlightedQuote(item.quote, item.highlight)}”
                      </p>
                    </div>

                    <div className="mt-6 border-t border-slate-200/80 pt-4 dark:border-[#1F2937]">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cyan-500/30 bg-cyan-500/10 font-mono text-xs font-bold text-cyan-700 dark:border-[#22D3EE]/30 dark:text-[#22D3EE]">
                            {item.avatarInitials}
                          </div>
                          <div>
                            <div className="text-sm font-bold text-slate-900 dark:text-[#F8FAFC]">
                              {item.author}
                            </div>
                            <div className="text-xs text-slate-600 dark:text-[#94A3B8]">
                              {item.role} • {item.company}
                            </div>
                          </div>
                        </div>

                        <a
                          href={item.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${item.author} recommendation on LinkedIn`}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-cyan-500/40 hover:text-cyan-700 dark:border-[#1F2937] dark:text-[#94A3B8] dark:hover:border-[#22D3EE]/40 dark:hover:text-[#22D3EE]"
                        >
                          <Linkedin className="h-4 w-4" />
                        </a>
                      </div>

                      <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-slate-500 dark:text-[#94A3B8]">
                        <span>{item.relationship}</span>
                        <span>{item.date}</span>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
        </AnimatePresence>
      </motion.div>

      {/* Bottom CTA */}
      <SpotlightCard
        enableTilt={false}
        className="mt-14 p-8 text-center sm:p-10"
      >
        <p className="eyebrow">SHARE YOUR EXPERIENCE</p>
        <h2 className="mt-2 text-xl font-bold text-slate-900 dark:text-[#F8FAFC] sm:text-2xl">
          Worked together? Leave a recommendation on LinkedIn
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-300">
          If we collaborated at Publix, Infosys, Robosoft, or on AI research, I would greatly appreciate your endorsement on LinkedIn.
        </p>
        <a
          href={portfolioData.profile.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-600 to-emerald-600 px-5 py-3 text-sm font-semibold text-white transition-all hover:brightness-110 dark:from-[#22D3EE] dark:to-[#10B981] dark:text-[#0B0F19]"
        >
          <Linkedin className="h-4 w-4" />
          Recommend on LinkedIn
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </SpotlightCard>
    </div>
  );
}
