import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Briefcase, Building2, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { EASE_OUT_EXPO, SectionHeader, SpotlightSurface } from './MotionPrimitives';

export function ExperienceSection() {
  const [activeId, setActiveId] = useState(EXPERIENCES[0].id);
  const activeExp = EXPERIENCES.find((e) => e.id === activeId) || EXPERIENCES[0];

  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <SectionHeader
        index="01"
        eyebrow="Production Engineering History"
        icon={<Briefcase className="h-3.5 w-3.5" />}
        title="Internship Experience"
        subtitle="Select an internship to inspect delivered systems, quantified impact, and production stacks across Beans.ai and Tracxn."
      />

      {/* Editorial Tabbed Dossier (Replaces stacked repetitive cards) */}
      <div className="grid gap-6 lg:grid-cols-[0.72fr_1.28fr]">
        {/* Left: Role Selector Column */}
        <div
          role="tablist"
          aria-label="Select internship"
          className="flex flex-row gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
        >
          {EXPERIENCES.map((exp, idx) => {
            const active = exp.id === activeExp.id;
            return (
              <button
                key={exp.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(exp.id)}
                className={`relative flex shrink-0 flex-col items-start rounded-2xl border p-4 text-left transition-colors lg:w-full ${
                  active
                    ? 'border-indigo-500/40 bg-white dark:bg-[#0E1119]'
                    : 'border-zinc-300/70 bg-white/50 hover:border-indigo-400/40 dark:border-zinc-800/80 dark:bg-[#0B0D14]/60'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="exp-active-bar"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="absolute bottom-2 left-2 right-2 h-[2px] rounded-full bg-gradient-to-r from-indigo-500 to-amber-500 lg:top-3 lg:bottom-3 lg:right-auto lg:left-0 lg:h-auto lg:w-[3px]"
                  />
                )}
                <div className="flex w-full items-center justify-between gap-3">
                  <span className="font-mono text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                    0{idx + 1} · {exp.company}
                  </span>
                  <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    {exp.period.split('|')[0]}
                  </span>
                </div>
                <div className="font-display mt-1.5 text-base font-bold text-[#11131A] dark:text-[#F3F1EA]">
                  {exp.role}
                </div>
                <div className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{exp.type}</div>
              </button>
            );
          })}
        </div>

        {/* Right: Active Dossier Panel */}
        <SpotlightSurface
          spotlightColor="rgba(99, 102, 241, 0.14)"
          className="rounded-2xl border border-zinc-300/80 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-[#0E1119]"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeExp.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
            >
              <div className="flex flex-col gap-4 border-b border-zinc-200 pb-6 sm:flex-row sm:items-start sm:justify-between dark:border-zinc-800">
                <div>
                  <span className="rounded-md bg-indigo-500/10 px-2.5 py-1 font-mono text-xs font-medium text-indigo-700 dark:text-indigo-300">
                    {activeExp.type}
                  </span>
                  <h3 className="font-display mt-3 text-2xl font-bold text-[#11131A] dark:text-[#F3F1EA]">
                    {activeExp.role}
                  </h3>
                  <div className="mt-1.5 flex flex-wrap items-center gap-3 text-sm text-zinc-600 dark:text-zinc-400">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#11131A] dark:text-[#F3F1EA]">
                      <Building2 className="h-4 w-4 text-indigo-500" />
                      {activeExp.company}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs">
                      <Calendar className="h-3.5 w-3.5 text-amber-500" />
                      {activeExp.period}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs">
                      <MapPin className="h-3.5 w-3.5" />
                      {activeExp.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* Impact KPIs Row */}
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {activeExp.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-zinc-200 bg-zinc-50/90 px-3.5 py-3 dark:border-zinc-800 dark:bg-[#07080D]/80"
                  >
                    <div className="font-display text-lg font-bold text-indigo-600 dark:text-indigo-300">
                      {m.value}
                    </div>
                    <div className="text-[11px] text-zinc-500 dark:text-zinc-400">{m.label}</div>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                {activeExp.summary}
              </p>

              <ul className="mt-4 space-y-2.5">
                {activeExp.highlights.map((bullet, idx) => (
                  <motion.li
                    key={bullet}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.22, delay: idx * 0.05 }}
                    className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                    <span>{bullet}</span>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-zinc-200 pt-4 dark:border-zinc-800">
                {activeExp.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-[#07080D] dark:text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </SpotlightSurface>
      </div>
    </section>
  );
}
