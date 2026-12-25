import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  FileDown,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  AuroraHeroBackdrop,
  EASE_OUT_EXPO,
  MagneticWrap,
  MovingBorderPill,
  SpotlightSurface,
} from './MotionPrimitives';

const IMPACT_SLIDES = [
  {
    metric: '200K+',
    label: 'Addresses Standardized',
    context: 'Beans.ai · USPS Pipeline & Map QA Agent',
  },
  {
    metric: '-37%',
    label: 'LLM Inference Cost',
    context: 'Tracxn · 30% Faster API & GPU Deploy',
  },
  {
    metric: '470+',
    label: 'React Files Refactored',
    context: 'Beans.ai · Modular UI Architecture',
  },
  {
    metric: '31',
    label: 'Public Repositories',
    context: 'Python, FastAPI, AI Agents & SaaS',
  },
];

const CORE_ORBIT_STACK = ['Python', 'FastAPI', 'LangGraph', 'PostgreSQL', 'React', 'AWS'];

function MaskedRevealLine({ children, delay = 0 }) {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) return <span className="block">{children}</span>;

  return (
    <span className="block overflow-hidden pb-2">
      <motion.span
        initial={{ y: '108%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration: 0.7, delay, ease: EASE_OUT_EXPO }}
        className="block"
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const [slideIdx, setSlideIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const smoothRotateX = useSpring(rotateX, { stiffness: 160, damping: 24 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 160, damping: 24 });

  useEffect(() => {
    if (shouldReduceMotion) return;
    const id = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % IMPACT_SLIDES.length);
    }, 3200);
    return () => clearInterval(id);
  }, [shouldReduceMotion]);

  function handleDockPointerMove(e) {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 4);
    rotateX.set(-py * 4);
  }

  function handleDockPointerLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const currentSlide = IMPACT_SLIDES[slideIdx];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-zinc-300/70 dark:border-zinc-800/80"
    >
      <AuroraHeroBackdrop />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-4 pt-16 pb-16 text-center sm:px-6 sm:pt-24 sm:pb-20">
        {/* Top Minimal Pill */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
        >
          <MovingBorderPill>
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500" />
            </span>
            <span>B.Tech CS &apos;27 · Open to Freelance &amp; Full-Time Roles</span>
          </MovingBorderPill>
        </motion.div>

        {/* Monumental Breathable Editorial Headline */}
        <h1 className="font-display mt-8 max-w-4xl text-4xl font-bold tracking-tight text-[#11131A] sm:text-6xl lg:text-[4.65rem] lg:leading-[1.03] dark:text-[#F3F1EA]">
          <MaskedRevealLine delay={0.05}>
            <span className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
              <span>{PROFILE.name}</span>
              <img
                src={PROFILE.avatarUrl}
                alt={PROFILE.name}
                width={52}
                height={52}
                className="inline-block h-11 w-11 rounded-2xl border-2 border-indigo-400/50 object-cover shadow-lg sm:h-14 sm:w-14"
              />
            </span>
          </MaskedRevealLine>
          <MaskedRevealLine delay={0.14}>
            <span className="font-serif-editorial bg-gradient-to-r from-indigo-600 via-violet-500 to-amber-500 bg-clip-text font-normal italic text-transparent dark:from-indigo-400 dark:via-violet-300 dark:to-amber-300">
              Engineering
            </span>{' '}
            AI systems &amp; SaaS.
          </MaskedRevealLine>
        </h1>

        {/* Concise 1-line descriptor */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.24, ease: EASE_OUT_EXPO }}
          className="mt-5 max-w-xl text-base text-zinc-600 sm:text-lg dark:text-zinc-400"
        >
          3× Intern at <strong className="font-semibold text-[#11131A] dark:text-[#F3F1EA]">Beans.ai</strong> &amp;{' '}
          <strong className="font-semibold text-[#11131A] dark:text-[#F3F1EA]">Tracxn</strong> · Founder-builder of{' '}
          <a
            href="https://libraryconnekto.me"
            target="_blank"
            rel="noreferrer"
            className="underline decoration-indigo-500/40 underline-offset-4 hover:text-indigo-600 dark:hover:text-indigo-300"
          >
            LibraryConnekto
          </a>
        </motion.p>

        {/* Clean Action Row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.32, ease: EASE_OUT_EXPO }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <MagneticWrap>
            <a
              href="#projects"
              className="group inline-flex h-11 items-center gap-2 rounded-full bg-indigo-600 px-6 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition-colors hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400"
            >
              <span>Selected Works</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </MagneticWrap>

          <a
            href={PROFILE.resumeUrl}
            download="Sandeep_Kumar_Resume.pdf"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-zinc-300 bg-white/90 px-5 text-sm font-semibold text-[#11131A] transition-colors hover:border-indigo-400 dark:border-zinc-700 dark:bg-[#0E1119] dark:text-[#F3F1EA] dark:hover:border-indigo-500/60"
          >
            <FileDown className="h-4 w-4 text-amber-500" />
            <span>Resume</span>
          </a>

          <div className="flex items-center gap-1.5 rounded-full border border-zinc-300/80 bg-white/75 px-2 py-1 dark:border-zinc-800 dark:bg-[#0E1119]/80">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="flex h-8 w-8 items-center justify-center rounded-full text-zinc-600 transition-colors hover:bg-indigo-500/10 hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-300"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-8 w-8 items-center justify-center rounded-full text-zinc-600 transition-colors hover:bg-indigo-500/10 hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-300"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.leetcodeUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LeetCode profile"
              className="flex h-8 w-8 items-center justify-center rounded-full text-zinc-600 transition-colors hover:bg-indigo-500/10 hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-300"
            >
              <Code2 className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex h-8 items-center gap-1.5 rounded-full px-2.5 font-mono text-xs text-zinc-600 transition-colors hover:bg-indigo-500/10 hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-300"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-amber-500" />
                  <span className="text-amber-600 dark:text-amber-400">Copied</span>
                </>
              ) : (
                <>
                  <Mail className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Email</span>
                  <Copy className="h-3 w-3 opacity-60" />
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Interactive 3D Tilt Showcase Dock */}
        <div
          onPointerMove={handleDockPointerMove}
          onPointerLeave={handleDockPointerLeave}
          style={{ perspective: 1200 }}
          className="mt-12 w-full max-w-4xl text-left"
        >
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20, rotateX: 8 }}
            animate={{ opacity: 1, y: 0 }}
            style={
              shouldReduceMotion
                ? undefined
                : { rotateX: smoothRotateX, rotateY: smoothRotateY, transformStyle: 'preserve-3d' }
            }
            transition={{ duration: 0.65, delay: 0.36, ease: EASE_OUT_EXPO }}
          >
            <SpotlightSurface
              spotlightColor="rgba(129, 140, 248, 0.14)"
              className="rounded-3xl border border-zinc-300/80 bg-white/85 p-5 shadow-2xl shadow-indigo-950/10 backdrop-blur-md sm:p-6 dark:border-zinc-800/90 dark:bg-[#0D1017]/80 dark:shadow-black/60"
            >
              <div className="grid items-center gap-6 md:grid-cols-[1.05fr_1fr_0.95fr]">
                {/* Module 1: Rotating Kinetic Proof Metric */}
                <div className="flex flex-col justify-between md:border-r md:border-zinc-200 md:pr-6 dark:md:border-zinc-800">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
                      Production Impact
                    </span>
                    <div className="flex gap-1">
                      {IMPACT_SLIDES.map((s, i) => (
                        <button
                          key={s.metric}
                          type="button"
                          onClick={() => setSlideIdx(i)}
                          aria-label={`Show ${s.label}`}
                          className={`h-1.5 rounded-full transition-all ${
                            i === slideIdx
                              ? 'w-5 bg-indigo-500'
                              : 'w-1.5 bg-zinc-300 hover:bg-zinc-400 dark:bg-zinc-700'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="mt-3 min-h-[72px]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentSlide.metric}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                      >
                        <div className="font-display text-4xl font-bold tracking-tight text-indigo-600 dark:text-indigo-400">
                          {currentSlide.metric}
                        </div>
                        <div className="mt-0.5 text-xs font-semibold text-[#11131A] dark:text-[#F3F1EA]">
                          {currentSlide.label}
                        </div>
                        <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                          {currentSlide.context}
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Module 2: Core Stack Pills */}
                <div className="md:border-r md:border-zinc-200 md:pr-6 dark:md:border-zinc-800">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
                    Core Stack
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {CORE_ORBIT_STACK.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-[#07080D] dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Module 3: Live SaaS Links */}
                <div>
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
                    Live Products
                  </div>
                  <div className="mt-3 space-y-2">
                    {[
                      { name: 'LibraryConnekto', url: 'https://libraryconnekto.me', tag: 'iStart' },
                      { name: 'ScantoAutoPrint', url: 'https://scantoautoprint.shop', tag: 'QR SaaS' },
                    ].map((site) => (
                      <a
                        key={site.name}
                        href={site.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50/80 px-3 py-2 transition-colors hover:border-indigo-400 dark:border-zinc-800 dark:bg-[#07080D]/90 dark:hover:border-indigo-500/60"
                      >
                        <div className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                          <span className="font-mono text-xs font-semibold text-[#11131A] dark:text-[#F3F1EA]">
                            {site.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono text-[10px] text-zinc-400">{site.tag}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-500" />
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </SpotlightSurface>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
