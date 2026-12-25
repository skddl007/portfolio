import { useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';

export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-gradient-to-r from-indigo-500 via-violet-400 to-amber-400"
    />
  );
}

/**
 * Magnetic button/link wrapper with gentle spring follow.
 */
export function MagneticWrap({ children, className = '', strength = 0.22 }) {
  const shouldReduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 22 });
  const springY = useSpring(y, { stiffness: 320, damping: 22 });

  function handleMove(e) {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * strength;
    x.set(offsetX);
    y.set(offsetY);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={shouldReduceMotion ? undefined : { x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Cursor-tracking spotlight surface without React re-renders.
 */
export function SpotlightSurface({
  children,
  className = '',
  spotlightColor = 'rgba(99, 102, 241, 0.14)',
}) {
  const shouldReduceMotion = useReducedMotion();
  const mouseX = useMotionValue(-350);
  const mouseY = useMotionValue(-350);

  function handlePointerMove(e) {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  function handlePointerLeave() {
    mouseX.set(-350);
    mouseY.set(-350);
  }

  const background = useMotionTemplate`radial-gradient(460px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`;

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`group relative overflow-hidden ${className}`}
    >
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/**
 * Moving conic-gradient border badge.
 */
export function MovingBorderPill({ children, className = '' }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className={`relative inline-flex overflow-hidden rounded-full p-[1px] ${className}`}>
      {!shouldReduceMotion ? (
        <motion.span
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-[-160%] bg-[conic-gradient(from_90deg_at_50%_50%,#6366f1_0%,#f59e0b_30%,transparent_55%,#6366f1_100%)] opacity-80"
        />
      ) : (
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border border-indigo-400/40"
        />
      )}
      <div className="relative inline-flex items-center gap-2 rounded-full bg-[#F6F4EE] px-3.5 py-1.5 font-mono text-xs font-medium text-indigo-950 dark:bg-[#07080D] dark:text-indigo-200">
        {children}
      </div>
    </div>
  );
}

/**
 * Smooth numeric counter for engineering impact metrics.
 */
export function AnimatedStatValue({ value }) {
  const shouldReduceMotion = useReducedMotion();
  const match = String(value).match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : null;
  const suffix = match ? match[2] : '';
  const [display, setDisplay] = useState(
    shouldReduceMotion || target === null ? value : `0${suffix}`,
  );
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (shouldReduceMotion || target === null || hasAnimated.current) {
      setDisplay(value);
      return;
    }
    hasAnimated.current = true;
    const controls = animate(0, target, {
      duration: 1.15,
      ease: EASE_OUT_EXPO,
      onUpdate: (latest) => setDisplay(`${Math.round(latest)}${suffix}`),
    });
    return () => controls.stop();
  }, [value, target, suffix, shouldReduceMotion]);

  return <span>{display}</span>;
}

/**
 * Aceternity-inspired Aurora + Orbital Rings & Meteors backdrop (distinct from grids/beams).
 */
export function AuroraHeroBackdrop() {
  const shouldReduceMotion = useReducedMotion();

  const meteors = [
    { top: '12%', left: '18%', delay: 0, duration: 4.5 },
    { top: '22%', left: '72%', delay: 1.8, duration: 5.2 },
    { top: '8%', left: '54%', delay: 3.1, duration: 4.8 },
    { top: '34%', left: '84%', delay: 2.4, duration: 5.6 },
  ];

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Smooth Aurora Mesh */}
      <div className="aurora-layer absolute -inset-12 opacity-90 dark:opacity-100" />

      {/* Concentric Orbital Rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          animate={shouldReduceMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 56, repeat: Infinity, ease: 'linear' }}
          className="h-[520px] w-[520px] rounded-full border border-indigo-500/12 sm:h-[680px] sm:w-[680px]"
        >
          <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-indigo-400/70 shadow-[0_0_12px_rgba(129,140,248,0.8)]" />
        </motion.div>
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          animate={shouldReduceMotion ? undefined : { rotate: -360 }}
          transition={{ duration: 78, repeat: Infinity, ease: 'linear' }}
          className="h-[760px] w-[760px] rounded-full border border-amber-500/10 sm:h-[960px] sm:w-[960px]"
        >
          <span className="absolute top-1/2 -right-1 h-2 w-2 -translate-y-1/2 rounded-full bg-amber-400/70 shadow-[0_0_12px_rgba(245,158,11,0.8)]" />
        </motion.div>
      </div>

      {/* Subtle Diagonal Meteor Streaks */}
      {!shouldReduceMotion &&
        meteors.map((m, idx) => (
          <motion.span
            key={idx}
            initial={{ opacity: 0, x: 0, y: 0 }}
            animate={{
              opacity: [0, 0.85, 0],
              x: [-20, 180],
              y: [-20, 180],
            }}
            transition={{
              duration: m.duration,
              delay: m.delay,
              repeat: Infinity,
              repeatDelay: 3.5,
              ease: 'easeOut',
            }}
            style={{ top: m.top, left: m.left }}
            className="absolute h-[1px] w-20 rotate-45 bg-gradient-to-r from-transparent via-indigo-400 to-amber-300"
          />
        ))}

      {/* Soft bottom fade into page canvas */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#F6F4EE] to-transparent dark:from-[#07080D]" />
    </div>
  );
}

export function SectionHeader({ index, eyebrow, icon, title, subtitle, action }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.38, ease: EASE_OUT_EXPO }}
      className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
    >
      <div>
        <div className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
          <span className="text-amber-600 dark:text-amber-400">{index}</span>
          <span className="text-zinc-300 dark:text-zinc-700">/</span>
          {icon}
          <span>{eyebrow}</span>
        </div>
        <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#11131A] sm:text-4xl dark:text-[#F3F1EA]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </motion.div>
  );
}

export function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
