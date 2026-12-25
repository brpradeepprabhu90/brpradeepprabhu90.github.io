import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Check,
  Copy,
  Globe,
  GraduationCap,
  Linkedin,
  Github,
  Mail,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import NeuralGlobeCanvas, {
  type GlobeMode,
} from '../components/NeuralGlobeCanvas';
import SkillConstellationCanvas from '../components/SkillConstellationCanvas';
import ResearchVisual3D from '../components/ResearchVisual3D';
import KineticMarquee from '../components/KineticMarquee';
import TestimonialDeck from '../components/TestimonialDeck';
import SpotlightCard from '../components/SpotlightCard';
import MagneticButton from '../components/MagneticButton';
import LiveClock from '../components/LiveClock';
import { portfolioData } from '../data/portfolio';
import { researchPapers } from '../data/research';
import { useSound } from '../context/SoundContext';

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

interface HomeProps {
  globeMode?: GlobeMode;
  onGlobeModeChange?: (mode: GlobeMode) => void;
}

export default function Home({ globeMode, onGlobeModeChange }: HomeProps) {
  const location = useLocation();
  const { playTick, playPulseChord } = useSound();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeExpertise, setActiveExpertise] = useState<string | null>(null);
  const [activeCompanyIdx, setActiveCompanyIdx] = useState(0);

  // Scroll-drawing glowing timeline rail
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ['start 72%', 'end 68%'],
  });
  const railScaleY = useTransform(timelineProgress, [0, 1], [0, 1]);

  // Cross-route hash-section smooth scroll
  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null;
    if (state?.scrollTo) {
      const targetId = state.scrollTo;
      const timer = window.setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 80);
      return () => window.clearTimeout(timer);
    }
  }, [location.state]);

  // Track active company chapter in sticky career timeline
  useEffect(() => {
    const els = portfolioData.experience.map((_, i) =>
      document.getElementById(`exp-chapter-${i}`)
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          const idx = Number(visible[0].target.getAttribute('data-idx'));
          if (!Number.isNaN(idx)) setActiveCompanyIdx(idx);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: 0.05 }
    );
    els.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.profile.email);
      setCopiedEmail(true);
      playPulseChord();
      window.setTimeout(() => setCopiedEmail(false), 2600);
    } catch {
      window.location.href = `mailto:${portfolioData.profile.email}`;
    }
  };

  const scrollTo = (id: string) => {
    playTick();
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <div className="relative overflow-x-clip">
      {/* =================================================================== */}
      {/* 00. FULL-BLEED SPATIAL HERO STAGE                                   */}
      {/* =================================================================== */}
      <section className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between bg-grid-pattern">
        {/* Subtle Architectural Corner Frame Markers */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-4 hidden justify-between font-mono text-[10px] tracking-[0.22em] text-slate-400 dark:text-slate-500 sm:flex lg:inset-x-8"
        >
          <span>+ 28.2336° N · 82.1812° W</span>
          <span className="flex items-center gap-3">
            <LiveClock />
            <span>+</span>
          </span>
        </div>

        <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-4 pb-12 pt-14 sm:px-6 lg:px-8 lg:pb-14 lg:pt-16">
          <div className="grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-4">
            {/* Left Column: Monumental Editorial Typography */}
            <div className="lg:col-span-6 xl:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="hairline-rule inline-flex items-center gap-2.5 rounded-full border bg-white/75 px-3.5 py-1.5 font-mono text-[10px] font-semibold tracking-[0.16em] text-cyan-800 backdrop-blur-xl dark:bg-[#0C1220]/75 dark:text-[#22D3EE]"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500 dark:bg-[#10B981]" />
                </span>
                {portfolioData.profile.topBadge}
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="eyebrow mt-7"
              >
                00 / {portfolioData.profile.eyebrow}
              </motion.p>

              {/* Award-grade Mixed Display Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="mt-4 font-display text-[clamp(2.85rem,6vw,5.25rem)] font-bold leading-[0.98] tracking-[-0.035em] text-slate-900 dark:text-[#F8FAFC]"
              >
                <span className="block">Pradeep Prabhu</span>
                <span className="font-editorial-italic text-gradient-brand block text-[clamp(3.15rem,6.6vw,5.75rem)] leading-[0.98]">
                  Bellikoth Ramesh
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.24 }}
                className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg"
              >
                Architecting{' '}
                <span className="font-editorial-italic text-[1.22em] text-slate-900 dark:text-white">
                  high-availability cloud systems
                </span>{' '}
                and human-centered AI for 16+ years—bridging enterprise scale at Publix with applied ML research at CU Boulder.
              </motion.p>

              {/* Tactile Magnetic CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.32 }}
                className="mt-9 flex flex-wrap items-center gap-3.5"
              >
                <MagneticButton>
                  <Link
                    to="/research"
                    onClick={() => playTick()}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-600 to-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-cyan-500/20 transition-all hover:brightness-110 dark:from-[#22D3EE] dark:to-[#10B981] dark:text-[#050811] dark:shadow-[#22D3EE]/25"
                  >
                    Explore Research
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </MagneticButton>
                <MagneticButton strength={0.2}>
                  <button
                    type="button"
                    onClick={() => scrollTo('experience')}
                    className="hairline-rule inline-flex items-center gap-2 rounded-full border bg-white/80 px-6 py-3.5 text-sm font-semibold text-slate-800 backdrop-blur-md transition-all hover:border-cyan-500/45 hover:text-cyan-700 dark:bg-[#0C1220]/75 dark:text-[#F8FAFC] dark:hover:border-[#22D3EE]/45 dark:hover:text-[#22D3EE]"
                  >
                    Career Chronology
                  </button>
                </MagneticButton>
              </motion.div>

              {/* Refined Hairline Metrics Row */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.42 }}
                className="hairline-rule mt-11 grid max-w-xl grid-cols-2 gap-x-6 gap-y-4 border-t pt-6 sm:grid-cols-4"
              >
                {portfolioData.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC]">
                      {m.value}
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                      {m.label}
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right Column: Interactive Multi-Mode 3D Observatory */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 xl:col-span-5"
            >
              <NeuralGlobeCanvas
                mode={globeMode}
                onModeChange={onGlobeModeChange}
              />
            </motion.div>
          </div>
        </div>

        {/* Bottom Scroll Cue */}
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 pb-6 sm:px-6 lg:px-8">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
            Interactive WebGL • ⌘K Quick Jump
          </span>
          <button
            type="button"
            onClick={() => scrollTo('research')}
            className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500 transition-colors hover:text-cyan-700 dark:text-slate-400 dark:hover:text-[#22D3EE]"
          >
            Scroll
            <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
          </button>
        </div>
      </section>

      {/* =================================================================== */}
      {/* KINETIC EDITORIAL MARQUEE                                           */}
      {/* =================================================================== */}
      <KineticMarquee />

      {/* =================================================================== */}
      {/* 01. RESEARCH MONOGRAPHS (Museum Exhibition Plates)                  */}
      {/* =================================================================== */}
      <section id="research" className="scroll-mt-20 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">01 / SELECTED RESEARCH</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-slate-900 dark:text-[#F8FAFC] sm:text-5xl">
                Applied AI{' '}
                <span className="font-editorial-italic text-gradient-brand text-[1.08em]">
                  Monographs
                </span>
              </h2>
            </div>
            <Link
              to="/research"
              onClick={() => playTick()}
              className="group inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-700 dark:text-[#22D3EE]"
            >
              Full Research Archive
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-14 space-y-10">
            {researchPapers.map((paper, idx) => (
              <motion.article
                key={paper.slug}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                variants={reveal}
              >
                <SpotlightCard enableTilt={false} className="overflow-hidden p-6 sm:p-8 lg:p-10">
                  <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
                    {/* Alternate visual left / right for rhythmic gallery flow */}
                    <div
                      className={`lg:col-span-5 ${
                        idx % 2 === 1 ? 'lg:order-2' : ''
                      }`}
                    >
                      <Link
                        to={`/research/${paper.slug}`}
                        className="block transition-transform duration-500 hover:scale-[1.02]"
                      >
                        <ResearchVisual3D
                          category={paper.category}
                          heightClass="h-56 sm:h-64 lg:h-72"
                        />
                      </Link>
                    </div>

                    <div
                      className={`relative lg:col-span-7 ${
                        idx % 2 === 1 ? 'lg:order-1' : ''
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-cyan-800 dark:border-[#22D3EE]/30 dark:text-[#22D3EE]">
                          <BookOpen className="h-3 w-3" />
                          {paper.badgeText}
                        </span>
                        <span
                          aria-hidden="true"
                          className="font-editorial-italic select-none text-5xl leading-none text-slate-900/10 dark:text-white/[0.1] sm:text-6xl"
                        >
                          0{idx + 1}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-bold leading-[1.16] tracking-[-0.02em] text-slate-900 dark:text-[#F8FAFC] sm:text-3xl">
                        <Link
                          to={`/research/${paper.slug}`}
                          onClick={() => playTick()}
                          className="transition-colors hover:text-cyan-700 dark:hover:text-[#22D3EE]"
                        >
                          {paper.title}
                        </Link>
                      </h3>

                      <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                        {paper.abstract}
                      </p>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {paper.tags.map((tag) => (
                          <span
                            key={tag}
                            className="hairline-rule rounded-full border bg-slate-50/80 px-3 py-1 font-mono text-[11px] text-slate-700 dark:bg-[#050811]/70 dark:text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="hairline-rule mt-7 flex flex-wrap items-center justify-between gap-4 border-t pt-5">
                        <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          {paper.date} · {paper.authors[0]}
                        </div>
                        <Link
                          to={`/research/${paper.slug}`}
                          onClick={() => playTick()}
                          className="group inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 font-mono text-xs font-semibold text-white transition-all hover:bg-cyan-700 dark:bg-[#F8FAFC] dark:text-[#050811] dark:hover:bg-[#22D3EE]"
                        >
                          {paper.homeCtaLabel.replace(' →', '')}
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 02. INTERACTIVE 3D SKILL CONSTELLATION                              */}
      {/* =================================================================== */}
      <section className="hairline-rule border-t bg-white/40 py-20 backdrop-blur-[2px] dark:bg-[#070B14]/55 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* 3D Interactive Constellation (Wide) */}
            <div className="lg:col-span-7">
              <p className="eyebrow">02 / TECHNICAL ARCHITECTURE</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-slate-900 dark:text-[#F8FAFC] sm:text-4xl">
                Full-Stack Cloud &amp;{' '}
                <span className="font-editorial-italic text-gradient-brand text-[1.1em]">
                  Applied AI Matrix
                </span>
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Hover planets inside the 3D orbital graph or select a domain on the right to isolate capabilities across cloud infrastructure, full-stack systems, and AI leadership.
              </p>

              <div className="mt-7">
                <div className="overflow-hidden rounded-3xl [&>div]:h-[300px] sm:[&>div]:h-[340px]">
                  <SkillConstellationCanvas
                    activeCategory={activeExpertise}
                    onSelectCategory={setActiveExpertise}
                  />
                </div>
              </div>
            </div>

            {/* Domain Matrix List */}
            <div className="space-y-4 lg:col-span-5">
              {portfolioData.coreExpertise.map((group, idx) => {
                const isFocused =
                  activeExpertise === null || activeExpertise === group.category;
                return (
                  <div
                    key={group.category}
                    onMouseEnter={() => setActiveExpertise(group.category)}
                    onMouseLeave={() => setActiveExpertise(null)}
                    className={`hairline-rule rounded-2xl border p-5 backdrop-blur-md transition-all duration-300 ${
                      isFocused
                        ? 'bg-white/90 shadow-lg shadow-cyan-500/[0.04] dark:bg-[#0C1220]/90'
                        : 'bg-white/40 opacity-45 dark:bg-[#0C1220]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-slate-900 dark:text-[#F8FAFC]">
                        <span
                          className={`h-2 w-2 rounded-full ${
                            group.accent === 'cyan'
                              ? 'bg-cyan-600 dark:bg-[#22D3EE]'
                              : 'bg-emerald-600 dark:bg-[#10B981]'
                          }`}
                        />
                        {group.category}
                      </span>
                      <span className="font-mono text-[10px] text-slate-400">
                        0{idx + 1}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="hairline-rule rounded-full border bg-slate-50 px-3 py-1 font-mono text-[11px] font-medium text-slate-700 dark:bg-[#050811]/80 dark:text-slate-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 03. STICKY SPLIT-SCROLL CAREER CHRONOLOGY (#experience)             */}
      {/* =================================================================== */}
      <section
        id="experience"
        className="hairline-rule scroll-mt-20 border-t py-20 md:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Sticky Editorial Chapter Index */}
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <p className="eyebrow">03 / CAREER CHRONOLOGY</p>
                <h2 className="mt-3 font-display text-4xl font-bold tracking-[-0.03em] text-slate-900 dark:text-[#F8FAFC] sm:text-5xl">
                  16+ Years{' '}
                  <span className="font-editorial-italic text-gradient-brand block text-[1.08em]">
                    Shipping at Scale
                  </span>
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  From full-stack product craft to enterprise technical leadership and cloud-native Kubernetes architecture.
                </p>

                {/* Live Active Chapter Nav */}
                <ul className="mt-8 hidden space-y-2 lg:block">
                  {portfolioData.experience.map((item, idx) => {
                    const active = idx === activeCompanyIdx;
                    return (
                      <li key={item.company}>
                        <button
                          type="button"
                          onClick={() => scrollTo(`exp-chapter-${idx}`)}
                          className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition-all ${
                            active
                              ? 'bg-cyan-500/10 text-cyan-800 dark:bg-[#22D3EE]/10 dark:text-[#22D3EE]'
                              : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                          }`}
                        >
                          <span className="font-mono text-[11px] font-semibold">
                            0{idx + 1}
                          </span>
                          <span className="truncate font-display text-sm font-semibold">
                            {item.company.replace(' Pvt Limited', '')}
                          </span>
                          <span
                            className={`ml-auto h-px transition-all ${
                              active
                                ? 'w-6 bg-cyan-600 dark:bg-[#22D3EE]'
                                : 'w-2 bg-slate-300 dark:bg-slate-700'
                            }`}
                          />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            {/* Right Scroll-Drawn Timeline Cards */}
            <div ref={timelineRef} className="relative space-y-8 lg:col-span-8">
              <div
                aria-hidden="true"
                className="absolute bottom-4 left-4 top-4 w-[2px] rounded-full bg-slate-200 dark:bg-white/[0.08]"
              />
              <motion.div
                aria-hidden="true"
                style={{ scaleY: railScaleY }}
                className="absolute bottom-4 left-4 top-4 w-[2px] origin-top rounded-full bg-gradient-to-b from-[#22D3EE] via-[#10B981] to-[#818CF8] shadow-[0_0_12px_rgba(34,211,238,0.6)]"
              />

              {portfolioData.experience.map((companyItem, idx) => (
                <motion.div
                  key={companyItem.company}
                  id={`exp-chapter-${idx}`}
                  data-idx={idx}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  variants={reveal}
                  className="relative scroll-mt-28 pl-12"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute left-[9px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 bg-white transition-all duration-300 dark:bg-[#050811] ${
                      activeCompanyIdx === idx
                        ? 'scale-125 border-cyan-600 shadow-[0_0_14px_rgba(34,211,238,0.8)] dark:border-[#22D3EE]'
                        : 'border-slate-300 dark:border-slate-600'
                    }`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-[#10B981]" />
                  </span>

                  <SpotlightCard enableTilt={false} className="p-6 sm:p-8">
                    <div className="hairline-rule flex flex-wrap items-center justify-between gap-2 border-b pb-4">
                      <div className="flex items-center gap-2.5">
                        <Briefcase className="h-4 w-4 text-cyan-700 dark:text-[#22D3EE]" />
                        <h3 className="font-display text-xl font-bold text-slate-900 dark:text-[#F8FAFC]">
                          {companyItem.company}
                        </h3>
                      </div>
                      {companyItem.duration && (
                        <span className="hairline-rule rounded-full border bg-slate-100/80 px-3 py-1 font-mono text-[11px] text-slate-600 dark:bg-[#050811]/80 dark:text-slate-300">
                          {companyItem.duration}
                        </span>
                      )}
                    </div>

                    <div className="mt-5 space-y-6">
                      {companyItem.roles.map((role) => (
                        <div key={`${companyItem.company}-${role.title}`}>
                          <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                            <h4 className="font-display text-base font-semibold text-slate-900 dark:text-[#F8FAFC]">
                              {role.title}
                            </h4>
                            <span className="font-mono text-xs text-cyan-700 dark:text-[#22D3EE]">
                              {role.period} • {role.location}
                            </span>
                          </div>
                          {role.highlights.length > 0 && (
                            <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                              {role.highlights.map((bullet) => (
                                <li
                                  key={bullet}
                                  className="flex items-start gap-2.5"
                                >
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500/80 dark:bg-[#10B981]" />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 04. CREDENTIALS, EDUCATION & HONORS (#credentials)                  */}
      {/* =================================================================== */}
      <section
        id="credentials"
        className="hairline-rule scroll-mt-20 border-t bg-white/40 py-20 backdrop-blur-[2px] dark:bg-[#070B14]/55 md:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">04 / CREDENTIALS &amp; RECOGNITION</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-slate-900 dark:text-[#F8FAFC] sm:text-4xl">
                Academic Rigor &amp;{' '}
                <span className="font-editorial-italic text-gradient-brand text-[1.1em]">
                  Industry Certifications
                </span>
              </h2>
            </div>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {/* Education */}
            <SpotlightCard className="p-7">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-700 dark:text-[#22D3EE]">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-[#F8FAFC]">
                    Education
                  </h3>
                </div>
                <span className="font-editorial-italic text-3xl text-slate-900/10 dark:text-white/10">
                  01
                </span>
              </div>

              <div className="mt-6 space-y-4">
                {portfolioData.education.map((edu) => (
                  <div
                    key={edu.institution}
                    className="hairline-rule rounded-xl border bg-slate-50/70 p-4 dark:bg-[#050811]/70"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-cyan-700 dark:text-[#22D3EE]">
                        {edu.period}
                      </span>
                      {edu.badge && (
                        <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:text-[#10B981]">
                          {edu.badge}
                        </span>
                      )}
                    </div>
                    <h4 className="mt-2 font-display text-sm font-bold text-slate-900 dark:text-[#F8FAFC]">
                      {edu.institution}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {edu.degree}
                    </p>
                  </div>
                ))}
              </div>
            </SpotlightCard>

            {/* Certifications */}
            <SpotlightCard className="p-7">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-700 dark:text-[#10B981]">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-[#F8FAFC]">
                    Certifications
                  </h3>
                </div>
                <span className="font-editorial-italic text-3xl text-slate-900/10 dark:text-white/10">
                  02
                </span>
              </div>

              <ul className="mt-6 space-y-2.5">
                {portfolioData.certifications.map((cert) => (
                  <li
                    key={cert}
                    className="hairline-rule flex items-start gap-2.5 rounded-xl border bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-700 dark:bg-[#050811]/70 dark:text-slate-200"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-[#10B981]" />
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>

            {/* Honors & Languages */}
            <SpotlightCard className="p-7">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-700 dark:text-[#22D3EE]">
                    <Award className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-[#F8FAFC]">
                    Honors &amp; Languages
                  </h3>
                </div>
                <span className="font-editorial-italic text-3xl text-slate-900/10 dark:text-white/10">
                  03
                </span>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                  Awards &amp; Recognition
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {portfolioData.awards.map((award) => (
                    <span
                      key={award}
                      className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3 py-1.5 font-mono text-xs font-medium text-cyan-800 dark:border-[#22D3EE]/30 dark:text-[#22D3EE]"
                    >
                      <Award className="h-3.5 w-3.5" />
                      {award}
                    </span>
                  ))}
                </div>
              </div>

              <div className="hairline-rule mt-6 border-t pt-5">
                <h4 className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                  <Globe className="h-3.5 w-3.5 text-emerald-600 dark:text-[#10B981]" />
                  Languages
                </h4>
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  {portfolioData.languages.map((lang) => (
                    <div
                      key={lang.name}
                      className="hairline-rule rounded-xl border bg-slate-50/70 px-3 py-2 dark:bg-[#050811]/70"
                    >
                      <div className="text-sm font-semibold text-slate-900 dark:text-[#F8FAFC]">
                        {lang.name}
                      </div>
                      <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                        {lang.proficiency}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 05. EDITORIAL PULL-QUOTE TESTIMONIAL DECK                           */}
      {/* =================================================================== */}
      <section className="hairline-rule border-t py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="eyebrow">05 / PEER &amp; LEADERSHIP VOICES</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-slate-900 dark:text-[#F8FAFC] sm:text-4xl">
              Endorsed by{' '}
              <span className="font-editorial-italic text-gradient-brand text-[1.1em]">
                Engineers &amp; Leaders
              </span>
            </h2>
          </div>

          <TestimonialDeck />
        </div>
      </section>

      {/* =================================================================== */}
      {/* 06. MONUMENTAL CONTACT FINALE (#contact)                            */}
      {/* =================================================================== */}
      <section
        id="contact"
        className="hairline-rule scroll-mt-20 border-t py-20 md:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="hairline-rule relative overflow-hidden rounded-[2rem] border bg-gradient-to-br from-white via-cyan-50/45 to-emerald-50/45 px-7 py-14 shadow-2xl shadow-cyan-500/[0.04] backdrop-blur-xl dark:from-[#0B101D] dark:via-[#0B1626] dark:to-[#081A1A] sm:px-14 sm:py-20">
            {/* Oversized Monogram Watermark */}
            <span
              aria-hidden="true"
              className="font-display pointer-events-none absolute -bottom-16 -right-8 select-none text-[16rem] font-extrabold leading-none text-slate-900/[0.03] dark:text-white/[0.028] sm:text-[24rem]"
            >
              PP
            </span>

            <div className="relative z-10 max-w-3xl">
              <p className="eyebrow">06 / GET IN TOUCH</p>
              <h2 className="mt-4 font-display text-[clamp(2.5rem,5.5vw,4.75rem)] font-bold leading-[1.02] tracking-[-0.035em] text-slate-900 dark:text-[#F8FAFC]">
                Let’s build what{' '}
                <span className="font-editorial-italic text-gradient-brand text-[1.08em]">
                  matters.
                </span>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Open to research collaborations in human-centered AI, speech &amp; health machine learning, and conversations around scalable cloud-native architecture.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <MagneticButton>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="hairline-rule inline-flex items-center gap-3 rounded-full border bg-white/95 px-6 py-3.5 font-mono text-xs font-semibold text-slate-900 shadow-md transition-all hover:border-cyan-500/50 dark:bg-[#050811]/90 dark:text-[#F8FAFC] dark:hover:border-[#22D3EE]/50 sm:text-sm"
                  >
                    <Mail className="h-4 w-4 text-cyan-700 dark:text-[#22D3EE]" />
                    <span>{portfolioData.profile.email}</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-cyan-500/12 px-2.5 py-0.5 text-[10px] font-bold text-cyan-800 dark:text-[#22D3EE]">
                      {copiedEmail ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-600 dark:text-[#10B981]" />
                          COPIED
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          COPY
                        </>
                      )}
                    </span>
                  </button>
                </MagneticButton>

                <MagneticButton strength={0.2}>
                  <a
                    href={portfolioData.profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-600 to-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all hover:brightness-110 dark:from-[#22D3EE] dark:to-[#10B981] dark:text-[#050811]"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                </MagneticButton>

                <MagneticButton strength={0.2}>
                  <a
                    href={portfolioData.profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hairline-rule inline-flex items-center gap-2 rounded-full border bg-white/90 px-6 py-3.5 text-sm font-semibold text-slate-800 transition-all hover:border-cyan-500/45 dark:bg-[#050811]/85 dark:text-[#F8FAFC] dark:hover:border-[#22D3EE]/45"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                </MagneticButton>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-emerald-600 dark:text-[#10B981]" />
                  {portfolioData.profile.fullLocation}
                </span>
                <span className="opacity-40">•</span>
                <LiveClock />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
