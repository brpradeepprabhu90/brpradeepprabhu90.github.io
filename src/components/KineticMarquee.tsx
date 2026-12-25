const ROW_A = [
  { text: 'Distributed Cloud', italic: false },
  { text: 'Kubernetes · CKAD', italic: true },
  { text: 'Dual-Parent Voice AI', italic: false },
  { text: 'Applied ML Research', italic: true },
  { text: 'Go & .NET Core', italic: false },
  { text: 'Human-Centered AI', italic: true },
  { text: 'React & Three.js', italic: false },
  { text: 'Neuro-Nutritional ML', italic: true },
];

const ROW_B = [
  '16+ YRS ENTERPRISE ARCHITECTURE',
  'MS AI @ CU BOULDER',
  'LEAD SOFTWARE ENGINEER @ PUBLIX',
  'HACKATHON FIRST PLACE',
  'BEST EMPLOYEE (2×)',
  'INSTA AWARD (2×)',
  'ZENODO PUBLISHED PREPRINTS',
  'FULL-STACK SYSTEMS & DATA VIZ',
];

export default function KineticMarquee() {
  return (
    <section
      aria-label="Capabilities and milestones"
      className="hairline-rule relative overflow-hidden border-y bg-white/50 py-7 backdrop-blur-sm dark:bg-[#070B14]/70 sm:py-9"
    >
      {/* Subtle edge fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#F6F7F9] to-transparent dark:from-[#050811] sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#F6F7F9] to-transparent dark:from-[#050811] sm:w-28"
      />

      {/* Row 1: Editorial display serif + geometric sans */}
      <div className="group flex overflow-hidden">
        <div className="animate-marquee flex shrink-0 items-center gap-8 pr-8 group-hover:[animation-play-state:paused] sm:gap-12 sm:pr-12">
          {[...ROW_A, ...ROW_A].map((item, idx) => (
            <span
              key={`a-${idx}`}
              className="flex items-center gap-8 whitespace-nowrap sm:gap-12"
            >
              <span
                className={
                  item.italic
                    ? 'font-editorial-italic text-3xl text-cyan-700 dark:text-[#22D3EE] sm:text-4xl'
                    : 'font-display text-2xl font-semibold tracking-tight text-slate-800 dark:text-slate-100 sm:text-3xl'
                }
              >
                {item.text}
              </span>
              <span className="h-1.5 w-1.5 rotate-45 bg-emerald-500/80 dark:bg-[#10B981]" />
            </span>
          ))}
        </div>
      </div>

      {/* Row 2: Crisp reversed monospace index ribbon */}
      <div className="group mt-4 flex overflow-hidden">
        <div className="animate-marquee-reverse flex shrink-0 items-center gap-8 pr-8 group-hover:[animation-play-state:paused] sm:gap-10 sm:pr-10">
          {[...ROW_B, ...ROW_B].map((label, idx) => (
            <span
              key={`b-${idx}`}
              className="flex items-center gap-8 whitespace-nowrap font-mono text-[11px] font-medium tracking-[0.22em] text-slate-500 dark:text-slate-400 sm:gap-10"
            >
              {label}
              <span className="text-cyan-600/70 dark:text-[#22D3EE]/60">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
