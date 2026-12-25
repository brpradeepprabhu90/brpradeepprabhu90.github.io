import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Check,
  Copy,
  Cpu,
  Github,
  Globe,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Quote,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import NeuralGlobeCanvas, {
  type GlobeMode,
} from '../components/NeuralGlobeCanvas';
import SkillConstellationCanvas from '../components/SkillConstellationCanvas';
import SpotlightCard from '../components/SpotlightCard';
import MagneticButton from '../components/MagneticButton';
import { portfolioData } from '../data/portfolio';
import { researchPapers } from '../data/research';
import { testimonials } from '../data/testimonials';

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

interface HomeProps {
  globeMode?: GlobeMode;
  onGlobeModeChange?: (mode: GlobeMode) => void;
}

export default function Home({ globeMode, onGlobeModeChange }: HomeProps) {
  const location = useLocation();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeExpertise, setActiveExpertise] = useState<string | null>(null);

  // Scroll-drawing glowing timeline rail
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const railScaleY = useTransform(timelineProgress, [0, 1], [0, 1]);

  // Smooth-scroll when navigated from another route with state.scrollTo
  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null;
    if (state?.scrollTo) {
      const targetId = state.scrollTo;
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 80);
      return () => window.clearTimeout(timer);
    }
  }, [location.state]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = `mailto:${portfolioData.profile.email}`;
    }
  };

  const scrollToExperience = () => {
    const el = document.getElementById('experience');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const previewTestimonials = testimonials.slice(0, 3);

  return (
    <div className="relative overflow-x-clip">
      {/* =================================================================== */}
      {/* 1. SPATIAL INTERACTIVE HERO SECTION                                 */}
      {/* =================================================================== */}
      <section className="relative border-b border-slate-200/75 bg-grid-pattern dark:border-[#1F2937]/70">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-20 lg:pt-14">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
            {/* Left Column: Narrative & Magnetic CTAs */}
            <motion.div
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.55 }}
              variants={fadeUp}
              className="lg:col-span-6 xl:col-span-7"
            >
              {/* Live Status Pill */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 rounded-full border border-cyan-500/35 bg-cyan-500/10 px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-cyan-800 backdrop-blur-md dark:border-[#22D3EE]/35 dark:bg-[#22D3EE]/10 dark:text-[#22D3EE]"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500 dark:bg-[#10B981]" />
                </span>
                {portfolioData.profile.topBadge}
              </motion.div>

              {/* Monospace Eyebrow */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="eyebrow mt-6"
              >
                {portfolioData.profile.eyebrow}
              </motion.p>

              {/* Kinetic Two-Line Display H1 */}
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14 }}
                className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-[#F8FAFC] sm:text-5xl lg:text-[3.65rem] lg:leading-[1.06]"
              >
                <span className="block">Pradeep Prabhu</span>
                <span className="text-gradient-brand block">
                  Bellikoth Ramesh
                </span>
              </motion.h1>

              {/* Summary */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.22 }}
                className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg"
              >
                {portfolioData.profile.summary}
              </motion.p>

              {/* Magnetic CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.28 }}
                className="mt-8 flex flex-wrap items-center gap-3.5"
              >
                <MagneticButton>
                  <Link
                    to="/research"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-600 to-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all hover:brightness-110 dark:from-[#22D3EE] dark:to-[#10B981] dark:text-[#0B0F19] dark:shadow-[#22D3EE]/20"
                  >
                    Explore Research
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </MagneticButton>
                <MagneticButton strength={0.2}>
                  <button
                    type="button"
                    onClick={scrollToExperience}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300/90 bg-white/85 px-5 py-3 text-sm font-semibold text-slate-800 backdrop-blur-sm transition-all hover:border-cyan-500/50 hover:text-cyan-700 dark:border-[#1F2937] dark:bg-[#111827]/85 dark:text-[#F8FAFC] dark:hover:border-[#22D3EE]/50 dark:hover:text-[#22D3EE]"
                  >
                    Engineering Impact
                  </button>
                </MagneticButton>
              </motion.div>

              {/* Quick Metrics Strip with Spotlight Cards */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.36 }}
                className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4"
              >
                {portfolioData.metrics.map((metric) => (
                  <SpotlightCard
                    key={metric.label}
                    className="rounded-xl px-3.5 py-3"
                  >
                    <div className="font-mono text-base font-bold text-slate-900 dark:text-[#F8FAFC] sm:text-lg">
                      {metric.value}
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-[#94A3B8]">
                      {metric.label}
                    </div>
                  </SpotlightCard>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Column: Interactive Multi-Mode 3D Observatory */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="lg:col-span-6 xl:col-span-5"
            >
              <NeuralGlobeCanvas
                mode={globeMode}
                onModeChange={onGlobeModeChange}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 2. AI RESEARCH & INTERACTIVE 3D SKILL CONSTELLATION (#research)     */}
      {/* =================================================================== */}
      <section id="research" className="scroll-mt-20 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">AI RESEARCH &amp; PUBLICATIONS</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC] sm:text-3xl">
                Applied Machine Learning &amp; Core Systems Expertise
              </h2>
            </div>
            <Link
              to="/research"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-cyan-700 transition-colors hover:text-cyan-800 dark:text-[#22D3EE] dark:hover:text-[#67E8F9]"
            >
              View All Research →
            </Link>
          </div>

          {/* 3-Column Bento Grid with Spotlight Tilt Cards */}
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {researchPapers.slice(0, 2).map((paper, index) => (
              <motion.div
                key={paper.slug}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                variants={fadeUp}
              >
                <SpotlightCard className="flex h-full flex-col justify-between p-6">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider ${
                            index === 0
                              ? 'border border-cyan-500/30 bg-cyan-500/10 text-cyan-800 dark:border-[#22D3EE]/30 dark:text-[#22D3EE]'
                              : 'border border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:border-[#10B981]/30 dark:text-[#10B981]'
                          }`}
                        >
                          <BookOpen className="h-3 w-3" />
                          {paper.badgeText}
                        </span>
                        <span className="font-mono text-xs text-slate-500 dark:text-[#94A3B8]">
                          {paper.date}
                        </span>
                      </div>

                      <h3 className="mt-4 text-lg font-bold leading-snug text-slate-900 dark:text-[#F8FAFC]">
                        <Link
                          to={`/research/${paper.slug}`}
                          className="transition-colors hover:text-cyan-700 dark:hover:text-[#22D3EE]"
                        >
                          {paper.title}
                        </Link>
                      </h3>

                      <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {paper.abstract}
                      </p>
                    </div>

                    <div className="mt-6">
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

                      <div className="mt-5 border-t border-slate-200/80 pt-4 dark:border-[#1F2937]">
                        <Link
                          to={`/research/${paper.slug}`}
                          className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-cyan-700 transition-colors hover:text-cyan-800 dark:text-[#22D3EE] dark:hover:text-[#67E8F9]"
                        >
                          {paper.homeCtaLabel}
                        </Link>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}

            {/* Card 3: Core Expertise + Live 3D Skill Constellation */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: 0.16 }}
              variants={fadeUp}
            >
              <SpotlightCard enableTilt={false} className="h-full p-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-slate-100 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-slate-700 dark:border-[#1F2937] dark:bg-[#0B0F19] dark:text-[#22D3EE]">
                    <Cpu className="h-3 w-3" />
                    CORE EXPERTISE
                  </span>
                  <Sparkles className="h-4 w-4 text-emerald-600 dark:text-[#10B981]" />
                </div>

                <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-[#F8FAFC]">
                  Full-Stack Cloud &amp; Applied AI Stack
                </h3>

                {/* Embedded Interactive 3D Skill Constellation */}
                <div className="mt-4">
                  <SkillConstellationCanvas
                    activeCategory={activeExpertise}
                    onSelectCategory={setActiveExpertise}
                  />
                </div>

                <div className="mt-4 space-y-2.5">
                  {portfolioData.coreExpertise.map((group) => {
                    const isFocused =
                      activeExpertise === null ||
                      activeExpertise === group.category;
                    return (
                      <div
                        key={group.category}
                        onMouseEnter={() => setActiveExpertise(group.category)}
                        onMouseLeave={() => setActiveExpertise(null)}
                        className={`rounded-xl border p-3 transition-all duration-200 ${
                          isFocused
                            ? 'border-slate-200 bg-slate-50/80 dark:border-[#1F2937] dark:bg-[#0B0F19]/80'
                            : 'border-slate-200/50 bg-slate-50/40 opacity-55 dark:border-[#1F2937]/50 dark:bg-[#0B0F19]/40'
                        }`}
                      >
                        <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-700 dark:text-[#F8FAFC]">
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              group.accent === 'cyan'
                                ? 'bg-cyan-600 dark:bg-[#22D3EE]'
                                : 'bg-emerald-600 dark:bg-[#10B981]'
                            }`}
                          />
                          {group.category}
                        </div>
                        <div className="mt-2 flex flex-wrap gap-1">
                          {group.skills.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-slate-700 dark:border-[#1F2937] dark:bg-[#111827] dark:text-slate-200"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </SpotlightCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 3. SCROLL-DRAWN ENGINEERING & LEADERSHIP TIMELINE (#experience)     */}
      {/* =================================================================== */}
      <section
        id="experience"
        className="scroll-mt-20 border-t border-slate-200/80 bg-slate-50/60 py-16 backdrop-blur-[2px] dark:border-[#1F2937]/70 dark:bg-[#0E1320]/45 md:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="eyebrow">ENGINEERING &amp; LEADERSHIP</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC] sm:text-3xl">
              16+ Years of Enterprise Software Delivery
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              Progression from full-stack developer to technical lead and cloud-native architect across retail enterprise, global consulting, and product engineering.
            </p>
          </div>

          <div ref={timelineRef} className="relative mt-12 space-y-8">
            {/* Static faint track */}
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-4 top-4 w-[2px] rounded-full bg-slate-200 dark:bg-[#1F2937] md:left-6"
            />
            {/* Animated scroll-drawn glowing energy rail */}
            <motion.div
              aria-hidden="true"
              style={{ scaleY: railScaleY }}
              className="absolute bottom-4 left-4 top-4 w-[2px] origin-top rounded-full bg-gradient-to-b from-[#22D3EE] via-[#10B981] to-[#818CF8] shadow-[0_0_12px_rgba(34,211,238,0.65)] md:left-6"
            />

            {portfolioData.experience.map((companyItem, idx) => (
              <motion.div
                key={companyItem.company}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                variants={fadeUp}
                className="relative pl-12 md:pl-16"
              >
                {/* Glowing timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute left-[9px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-cyan-600 bg-white shadow-[0_0_10px_rgba(34,211,238,0.5)] dark:border-[#22D3EE] dark:bg-[#0B0F19] md:left-[17px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-[#10B981]" />
                </span>

                <SpotlightCard enableTilt={false} className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-4 dark:border-[#1F2937]">
                    <div className="flex items-center gap-2.5">
                      <Briefcase className="h-4 w-4 text-cyan-700 dark:text-[#22D3EE]" />
                      <h3 className="text-lg font-bold text-slate-900 dark:text-[#F8FAFC] sm:text-xl">
                        {companyItem.company}
                      </h3>
                    </div>
                    {companyItem.duration && (
                      <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 font-mono text-xs text-slate-600 dark:border-[#1F2937] dark:bg-[#0B0F19] dark:text-[#94A3B8]">
                        {companyItem.duration}
                      </span>
                    )}
                  </div>

                  <div className="mt-5 space-y-6">
                    {companyItem.roles.map((role) => (
                      <div key={`${companyItem.company}-${role.title}`}>
                        <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                          <h4 className="text-base font-semibold text-slate-900 dark:text-[#F8FAFC]">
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
      </section>

      {/* =================================================================== */}
      {/* 4. CREDENTIALS, EDUCATION & HONORS (#credentials)                   */}
      {/* =================================================================== */}
      <section
        id="credentials"
        className="scroll-mt-20 border-t border-slate-200/80 py-16 dark:border-[#1F2937]/70 md:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div>
            <p className="eyebrow">CREDENTIALS, EDUCATION &amp; HONORS</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC] sm:text-3xl">
              Academic Foundation &amp; Industry Certifications
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {/* Column 1: Education */}
            <SpotlightCard className="p-6">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-700 dark:text-[#22D3EE]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-[#F8FAFC]">
                  Education
                </h3>
              </div>

              <div className="mt-6 space-y-5">
                {portfolioData.education.map((edu) => (
                  <div
                    key={edu.institution}
                    className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-[#1F2937] dark:bg-[#0B0F19]/70"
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
                    <h4 className="mt-2 text-sm font-bold text-slate-900 dark:text-[#F8FAFC]">
                      {edu.institution}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {edu.degree}
                    </p>
                  </div>
                ))}
              </div>
            </SpotlightCard>

            {/* Column 2: Certifications */}
            <SpotlightCard className="p-6">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-700 dark:text-[#10B981]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-[#F8FAFC]">
                  Certifications
                </h3>
              </div>

              <ul className="mt-6 space-y-3">
                {portfolioData.certifications.map((cert) => (
                  <li
                    key={cert}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-700 dark:border-[#1F2937] dark:bg-[#0B0F19]/70 dark:text-slate-200"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-[#10B981]" />
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>

            {/* Column 3: Honors & Languages */}
            <SpotlightCard className="p-6">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-700 dark:text-[#22D3EE]">
                  <Award className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-[#F8FAFC]">
                  Honors &amp; Languages
                </h3>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-[#94A3B8]">
                  Awards &amp; Recognition
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {portfolioData.awards.map((award) => (
                    <span
                      key={award}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/25 bg-cyan-500/10 px-3 py-1.5 font-mono text-xs font-medium text-cyan-800 dark:border-[#22D3EE]/30 dark:text-[#22D3EE]"
                    >
                      <Award className="h-3.5 w-3.5" />
                      {award}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-slate-200/80 pt-5 dark:border-[#1F2937]">
                <h4 className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-[#94A3B8]">
                  <Globe className="h-3.5 w-3.5 text-emerald-600 dark:text-[#10B981]" />
                  Languages
                </h4>
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  {portfolioData.languages.map((lang) => (
                    <div
                      key={lang.name}
                      className="rounded-lg border border-slate-200/80 bg-slate-50/70 px-3 py-2 dark:border-[#1F2937] dark:bg-[#0B0F19]/70"
                    >
                      <div className="text-sm font-semibold text-slate-900 dark:text-[#F8FAFC]">
                        {lang.name}
                      </div>
                      <div className="font-mono text-[11px] text-slate-500 dark:text-[#94A3B8]">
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
      {/* 5. TESTIMONIALS PREVIEW STRIP                                       */}
      {/* =================================================================== */}
      <section className="border-t border-slate-200/80 bg-slate-50/60 py-16 backdrop-blur-[2px] dark:border-[#1F2937]/70 dark:bg-[#0E1320]/45 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">PEER &amp; LEADERSHIP ENDORSEMENTS</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC] sm:text-3xl">
                What Colleagues &amp; Leaders Say
              </h2>
            </div>
            <Link
              to="/testimonials"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-cyan-700 transition-colors hover:text-cyan-800 dark:text-[#22D3EE] dark:hover:text-[#67E8F9]"
            >
              View All Testimonials →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {previewTestimonials.map((item) => (
              <SpotlightCard key={item.id} className="p-6">
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <Quote className="h-6 w-6 text-cyan-600/60 dark:text-[#22D3EE]/60" />
                    <p className="mt-3 line-clamp-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      “{item.quote}”
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-200/80 pt-4 dark:border-[#1F2937]">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan-500/30 bg-cyan-500/10 font-mono text-xs font-bold text-cyan-700 dark:border-[#22D3EE]/30 dark:text-[#22D3EE]">
                        {item.avatarInitials}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-900 dark:text-[#F8FAFC]">
                          {item.author}
                        </div>
                        <div className="font-mono text-[11px] text-slate-500 dark:text-[#94A3B8]">
                          {item.company}
                        </div>
                      </div>
                    </div>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:bg-[#0B0F19] dark:text-[#94A3B8]">
                      {item.category}
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 6. CONTACT CTA BANNER (#contact)                                    */}
      {/* =================================================================== */}
      <section
        id="contact"
        className="scroll-mt-20 border-t border-slate-200/80 py-16 dark:border-[#1F2937]/70 md:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-white/95 via-cyan-50/50 to-emerald-50/50 p-8 shadow-lg shadow-cyan-500/5 backdrop-blur-md dark:border-[#22D3EE]/30 dark:from-[#111827]/95 dark:via-[#0F1B2B]/95 dark:to-[#0C1E1E]/95 sm:p-12">
            {/* Subtle glowing corner orb */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-cyan-400/15 blur-3xl dark:bg-[#22D3EE]/15"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-emerald-400/15 blur-3xl dark:bg-[#10B981]/15"
            />

            <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="eyebrow">GET IN TOUCH</p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC] sm:text-3xl">
                  Let’s Collaborate on Cloud Systems or AI Research
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                  Open to research collaborations in human-centered AI, speech &amp; health machine learning, and conversations around scalable cloud-native architecture.
                </p>
                <p className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-slate-600 dark:text-[#94A3B8]">
                  <MapPin className="h-4 w-4 text-emerald-600 dark:text-[#10B981]" />
                  {portfolioData.profile.fullLocation}
                </p>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white/95 px-4 py-3.5 text-left transition-all hover:border-cyan-500/50 dark:border-[#1F2937] dark:bg-[#0B0F19]/90 dark:hover:border-[#22D3EE]/50"
                >
                  <span className="flex items-center gap-3 overflow-hidden">
                    <Mail className="h-4 w-4 shrink-0 text-cyan-700 dark:text-[#22D3EE]" />
                    <span className="truncate font-mono text-xs font-medium text-slate-800 dark:text-[#F8FAFC] sm:text-sm">
                      {portfolioData.profile.email}
                    </span>
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-700 dark:bg-[#111827] dark:text-[#22D3EE]">
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-[#10B981]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </span>
                </button>

                <div className="grid grid-cols-2 gap-3">
                  <MagneticButton className="w-full" strength={0.18}>
                    <a
                      href={portfolioData.profile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-600 to-emerald-600 px-4 py-3 text-sm font-semibold text-white transition-all hover:brightness-110 dark:from-[#22D3EE] dark:to-[#10B981] dark:text-[#0B0F19]"
                    >
                      <Linkedin className="h-4 w-4" />
                      LinkedIn
                    </a>
                  </MagneticButton>
                  <MagneticButton className="w-full" strength={0.18}>
                    <a
                      href={portfolioData.profile.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white/95 px-4 py-3 text-sm font-semibold text-slate-800 transition-all hover:border-cyan-500/50 dark:border-[#1F2937] dark:bg-[#0B0F19]/90 dark:text-[#F8FAFC] dark:hover:border-[#22D3EE]/50"
                    >
                      <Github className="h-4 w-4" />
                      GitHub
                    </a>
                  </MagneticButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
