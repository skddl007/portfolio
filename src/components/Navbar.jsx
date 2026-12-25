import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Command, FileText, Menu, Moon, Sun, Terminal, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { EASE_OUT_EXPO } from './MotionPrimitives';

const NAV_LINKS = [
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Repos', href: '#repos' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ dark, onToggleTheme, onOpenPalette }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-300/70 bg-[#F6F4EE]/85 backdrop-blur-md dark:border-zinc-800/80 dark:bg-[#07080D]/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="group flex items-center gap-2.5 rounded-lg">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-indigo-500/30 bg-indigo-500/10 text-indigo-600 transition-transform duration-200 group-hover:scale-105 dark:text-indigo-400">
            <Terminal className="h-4 w-4" />
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-display text-sm font-bold tracking-tight text-[#11131A] dark:text-[#F3F1EA]">
              {PROFILE.name}
            </span>
            <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
              @{PROFILE.handle}
            </span>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-zinc-600 transition-colors hover:bg-indigo-500/10 hover:text-indigo-700 dark:text-zinc-400 dark:hover:text-indigo-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            className="hidden items-center gap-2 rounded-lg border border-zinc-300/80 bg-white/80 px-2.5 py-1.5 font-mono text-xs text-zinc-600 transition-colors hover:border-indigo-400 hover:text-zinc-950 sm:inline-flex dark:border-zinc-800 dark:bg-[#0E1119] dark:text-zinc-400 dark:hover:border-indigo-500/50 dark:hover:text-zinc-100"
          >
            <Command className="h-3.5 w-3.5" />
            <span>Quick Jump</span>
            <kbd className="rounded bg-zinc-100 px-1.5 py-0.5 text-[10px] text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-300/80 bg-white/80 text-zinc-600 transition-colors hover:border-indigo-400 hover:text-zinc-950 dark:border-zinc-800 dark:bg-[#0E1119] dark:text-zinc-400 dark:hover:text-zinc-50"
          >
            {dark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-indigo-600" />}
          </button>

          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-300/80 bg-white text-zinc-700 md:hidden dark:border-zinc-800 dark:bg-[#0E1119] dark:text-zinc-300"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            className="overflow-hidden border-t border-zinc-200 bg-[#F6F4EE] px-4 py-3 md:hidden dark:border-zinc-800 dark:bg-[#07080D]"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-indigo-500/10 dark:text-zinc-300"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
