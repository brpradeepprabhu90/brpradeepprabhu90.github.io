import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, BadgeCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import { testimonials } from '../data/testimonials';
import { useSound } from '../context/SoundContext';

const AUTO_ADVANCE_MS = 7000;

export default function TestimonialDeck() {
  const { playTick } = useSound();
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const featuredList = testimonials.slice(0, 5);
  const current = featuredList[activeIdx];

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setActiveIdx((i) => (i + 1) % featuredList.length);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(id);
  }, [paused, featuredList.length]);

  const select = (idx: number) => {
    playTick();
    setActiveIdx(idx);
  };

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="hairline-rule relative overflow-hidden rounded-3xl border bg-white/85 p-7 backdrop-blur-xl dark:bg-[#0B101D]/85 sm:p-10 lg:p-14"
    >
      {/* Oversized watermark quotation mark */}
      <span
        aria-hidden="true"
        className="font-editorial-italic pointer-events-none absolute -top-6 right-8 select-none text-[13rem] leading-none text-cyan-600/[0.06] dark:text-[#22D3EE]/[0.06] sm:text-[18rem]"
      >
        “
      </span>

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-emerald-700 dark:border-[#10B981]/30 dark:text-[#10B981]">
            <BadgeCheck className="h-3.5 w-3.5" />
            VERIFIED LINKEDIN
          </span>
          <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
            0{activeIdx + 1} / 0{featuredList.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              select((activeIdx - 1 + featuredList.length) % featuredList.length)
            }
            aria-label="Previous recommendation"
            className="hairline-rule flex h-9 w-9 items-center justify-center rounded-full border bg-white/80 text-slate-700 transition-colors hover:border-cyan-500/40 hover:text-cyan-700 dark:bg-[#111827] dark:text-slate-300 dark:hover:border-[#22D3EE]/40 dark:hover:text-[#22D3EE]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => select((activeIdx + 1) % featuredList.length)}
            aria-label="Next recommendation"
            className="hairline-rule flex h-9 w-9 items-center justify-center rounded-full border bg-white/80 text-slate-700 transition-colors hover:border-cyan-500/40 hover:text-cyan-700 dark:bg-[#111827] dark:text-slate-300 dark:hover:border-[#22D3EE]/40 dark:hover:text-[#22D3EE]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Animated Pull-Quote */}
      <div className="relative z-10 mt-8 min-h-[190px] sm:min-h-[165px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <blockquote className="font-serif text-2xl leading-[1.32] text-slate-900 dark:text-[#F8FAFC] sm:text-3xl lg:text-[2.15rem]">
              “{current.quote}”
            </blockquote>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-cyan-500/35 bg-gradient-to-br from-cyan-500/15 to-emerald-500/15 font-mono text-xs font-bold text-cyan-700 dark:border-[#22D3EE]/35 dark:text-[#22D3EE]">
                  {current.avatarInitials}
                </div>
                <div>
                  <div className="font-display text-base font-semibold text-slate-900 dark:text-[#F8FAFC]">
                    {current.author}
                  </div>
                  <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {current.role} · {current.company} · {current.date}
                  </div>
                </div>
              </div>

              <a
                href={current.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-cyan-700 transition-colors hover:text-cyan-800 dark:text-[#22D3EE] dark:hover:text-[#67E8F9]"
              >
                Read on LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Author Selector Bar with Progress Indicator */}
      <div className="hairline-rule relative z-10 mt-9 flex flex-wrap items-center justify-between gap-4 border-t pt-6">
        <div className="flex flex-wrap gap-2">
          {featuredList.map((item, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => select(idx)}
                className={`relative overflow-hidden rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium transition-all ${
                  active
                    ? 'border border-cyan-600/40 bg-cyan-500/12 text-cyan-800 dark:border-[#22D3EE]/40 dark:bg-[#22D3EE]/12 dark:text-[#22D3EE]'
                    : 'hairline-rule border text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {item.author}
                {active && !paused && (
                  <motion.span
                    key={`bar-${activeIdx}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: AUTO_ADVANCE_MS / 1000, ease: 'linear' }}
                    className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#22D3EE] to-[#10B981]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <Link
          to="/testimonials"
          className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-slate-800 transition-colors hover:text-cyan-700 dark:text-slate-200 dark:hover:text-[#22D3EE]"
        >
          All {testimonials.length} Endorsements
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
