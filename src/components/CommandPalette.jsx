import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Copy, ExternalLink, FileText, Github, Linkedin, Search, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { EASE_OUT_EXPO } from './MotionPrimitives';

export function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const actions = [
    {
      label: 'Jump to Internship Experience',
      hint: 'Beans.ai & Tracxn',
      icon: <ArrowRight className="h-4 w-4 text-indigo-500" />,
      run: () => {
        document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      label: 'Jump to Shipped Projects',
      hint: 'Interactive Split Showcase',
      icon: <ArrowRight className="h-4 w-4 text-indigo-500" />,
      run: () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      label: 'Jump to GitHub Code Archive',
      hint: '31 public repositories',
      icon: <ArrowRight className="h-4 w-4 text-indigo-500" />,
      run: () => {
        document.getElementById('repos')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      label: 'Contact for Freelance / Roles',
      hint: PROFILE.email,
      icon: <ArrowRight className="h-4 w-4 text-amber-500" />,
      run: () => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      label: 'Open Resume PDF',
      hint: 'Sandeep_Kumar_Resume.pdf',
      icon: <FileText className="h-4 w-4 text-amber-500" />,
      run: () => {
        window.open(PROFILE.resumeUrl, '_blank', 'noreferrer');
        onClose();
      },
    },
    {
      label: 'Open GitHub Profile',
      hint: 'github.com/skddl007',
      icon: <Github className="h-4 w-4 text-zinc-400" />,
      run: () => {
        window.open(PROFILE.githubUrl, '_blank', 'noreferrer');
        onClose();
      },
    },
    {
      label: 'Open LinkedIn Profile',
      hint: 'linkedin.com/in/sandeep-kumar-ddl',
      icon: <Linkedin className="h-4 w-4 text-zinc-400" />,
      run: () => {
        window.open(PROFILE.linkedinUrl, '_blank', 'noreferrer');
        onClose();
      },
    },
    {
      label: 'Copy Email Address',
      hint: PROFILE.email,
      icon: <Copy className="h-4 w-4 text-zinc-400" />,
      run: async () => {
        await navigator.clipboard.writeText(PROFILE.email);
        onClose();
      },
    },
  ];

  const filtered = actions.filter(
    (a) =>
      a.label.toLowerCase().includes(query.toLowerCase()) ||
      a.hint.toLowerCase().includes(query.toLowerCase()),
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, activeIndex, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-4 pt-24 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick command palette"
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-300 bg-white shadow-2xl dark:border-zinc-800 dark:bg-[#0B0D14]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
              <Search className="h-4 w-4 text-zinc-400" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search commands"
                placeholder="Jump to section, project, or link..."
                className="w-full bg-transparent text-sm text-[#11131A] placeholder:text-zinc-400 focus:outline-none dark:text-[#F3F1EA]"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.map((item, idx) => (
                <button
                  key={item.label}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={item.run}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors ${
                    idx === activeIndex
                      ? 'bg-indigo-500/10'
                      : 'hover:bg-indigo-500/10'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {item.icon}
                    <div>
                      <div className="text-sm font-medium text-[#11131A] dark:text-[#F3F1EA]">
                        {item.label}
                      </div>
                      <div className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                        {item.hint}
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 text-zinc-400" />
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
