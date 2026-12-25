import { motion, useReducedMotion } from 'motion/react';
import {
  Award,
  Brain,
  Cloud,
  Code2,
  Cpu,
  Database,
  GraduationCap,
  Layout,
  Server,
  Trophy,
  Users,
} from 'lucide-react';
import { AWARDS, PROFILE, SKILL_GROUPS } from '../data/portfolioData';
import { Reveal, SectionHeader, SpotlightSurface } from './MotionPrimitives';

const ICON_MAP = {
  code: <Code2 className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />,
  server: <Server className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />,
  brain: <Brain className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />,
  layout: <Layout className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />,
  database: <Database className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />,
  cloud: <Cloud className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />,
};

const MARQUEE_ROW_A = [
  'Python',
  'FastAPI',
  'LangGraph',
  'LangChain',
  'PostgreSQL',
  'pgvector',
  'React.js',
  'Next.js',
  'Celery + Redis',
];

const MARQUEE_ROW_B = [
  'AWS EC2 & RDS',
  'GCP Compute Engine',
  'Docker',
  'PyTorch',
  'OpenAI Whisper',
  'Groq',
  'Playwright',
  'TypeScript',
  'Tailwind CSS',
];

function MarqueeTrack({ items, reverse = false }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className="flex flex-wrap justify-center gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="rounded-lg border border-zinc-300/80 bg-white px-3 py-1.5 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-[#0E1119] dark:text-zinc-300"
          >
            {item}
          </span>
        ))}
      </div>
    );
  }

  const doubled = [...items, ...items];

  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <motion.div
        animate={{ x: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className="flex w-max gap-3 py-1"
      >
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="shrink-0 rounded-xl border border-zinc-300/80 bg-white/90 px-4 py-2 font-mono text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-[#0E1119] dark:text-zinc-300"
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export function SkillsAndCredentials() {
  return (
    <>
      <section
        id="skills"
        className="border-t border-zinc-300/70 bg-white/40 dark:border-zinc-800/80 dark:bg-[#0B0D14]/60"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <SectionHeader
            index="04"
            eyebrow="Engineering Matrix"
            icon={<Cpu className="h-3.5 w-3.5" />}
            title="Technical Stack"
            subtitle="Structured by engineering domain — from Python/FastAPI microservices and LLM orchestration to cloud infrastructure."
          />

          <div className="mb-10 space-y-2.5">
            <MarqueeTrack items={MARQUEE_ROW_A} />
            <MarqueeTrack items={MARQUEE_ROW_B} reverse />
          </div>

          {/* Architectural Ledger List (No repetitive boxes) */}
          <div className="divide-y divide-zinc-300/70 border-y border-zinc-300/70 dark:divide-zinc-800 dark:border-zinc-800">
            {SKILL_GROUPS.map((group, idx) => (
              <Reveal
                key={group.title}
                delay={idx * 0.04}
                className="grid gap-4 py-5 md:grid-cols-[0.38fr_0.62fr] md:items-center"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10">
                    {ICON_MAP[group.icon]}
                  </span>
                  <h3 className="font-display text-base font-bold text-[#11131A] dark:text-[#F3F1EA]">
                    {group.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-zinc-300/80 bg-white px-3 py-1 font-mono text-xs text-zinc-700 transition-colors hover:border-indigo-400 dark:border-zinc-800 dark:bg-[#0D1017] dark:text-zinc-300 dark:hover:border-indigo-500/60"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="education" className="border-t border-zinc-300/70 dark:border-zinc-800/80">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-2">
            <Reveal>
              <div className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                <span className="text-amber-600 dark:text-amber-400">05</span>
                <span className="text-zinc-300 dark:text-zinc-700">/</span>
                <GraduationCap className="h-3.5 w-3.5" />
                <span>Academic Foundation</span>
              </div>
              <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#11131A] dark:text-[#F3F1EA]">
                Education &amp; Leadership
              </h2>

              <div className="mt-6 space-y-4">
                <SpotlightSurface
                  spotlightColor="rgba(99, 102, 241, 0.14)"
                  className="rounded-2xl border border-zinc-300/80 bg-white p-6 dark:border-zinc-800 dark:bg-[#0E1119]"
                >
                  <span className="rounded-md bg-amber-500/12 px-2.5 py-1 font-mono text-xs font-semibold text-amber-700 dark:text-amber-300">
                    Class of {PROFILE.education.graduation}
                  </span>
                  <h3 className="font-display mt-3 text-xl font-bold text-[#11131A] dark:text-[#F3F1EA]">
                    {PROFILE.education.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-zinc-600 dark:text-zinc-300">
                    {PROFILE.education.institution}
                  </p>

                  <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-indigo-500/25 bg-indigo-500/8 px-3.5 py-3 text-sm font-semibold text-[#11131A] dark:text-[#F3F1EA]">
                    <Users className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />
                    <span>{PROFILE.education.leadership}</span>
                  </div>

                  <div className="mt-5">
                    <div className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      Relevant Coursework
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {PROFILE.education.coursework.map((course) => (
                        <span
                          key={course}
                          className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs text-zinc-700 dark:border-zinc-800 dark:bg-[#07080D] dark:text-zinc-300"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightSurface>

                {/* Senior Secondary — Jawahar Navodaya Vidyalaya, Dholpur, Rajasthan */}
                <SpotlightSurface
                  spotlightColor="rgba(245, 158, 11, 0.12)"
                  className="rounded-2xl border border-zinc-300/80 bg-white p-6 dark:border-zinc-800 dark:bg-[#0E1119]"
                >
                  <span className="rounded-md bg-indigo-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                    {PROFILE.education.schooling.period}
                  </span>
                  <h3 className="font-display mt-3 text-xl font-bold text-[#11131A] dark:text-[#F3F1EA]">
                    {PROFILE.education.schooling.board}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-zinc-600 dark:text-zinc-300">
                    {PROFILE.education.schooling.institution}
                  </p>
                </SpotlightSurface>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                <Trophy className="h-3.5 w-3.5 text-amber-500" />
                <span>Recognition</span>
              </div>
              <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#11131A] dark:text-[#F3F1EA]">
                Scholarships &amp; Awards
              </h2>

              <div className="mt-6 divide-y divide-zinc-300/70 rounded-2xl border border-zinc-300/80 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-[#0E1119]">
                {AWARDS.map((award) => (
                  <div key={award.title} className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-500/12 text-amber-600 dark:text-amber-400">
                          <Award className="h-4 w-4" />
                        </span>
                        <div>
                          <h3 className="font-display text-base font-bold text-[#11131A] dark:text-[#F3F1EA]">
                            {award.title}
                          </h3>
                          <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                            {award.organization}
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                            {award.detail}
                          </p>
                        </div>
                      </div>
                      {award.period && (
                        <span className="shrink-0 font-mono text-[11px] text-zinc-400">
                          {award.period}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
