import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, FolderGit2, Github, RotateCcw, Search, Star, X } from 'lucide-react';
import { GITHUB_REPOS, PROFILE } from '../data/portfolioData';
import { EASE_OUT_EXPO, SectionHeader } from './MotionPrimitives';

const REPO_CATEGORIES = ['All', 'AI / ML', 'Full-Stack', 'Systems & CN', 'Coursework & DSA'];

const LANG_COLORS = {
  Python: 'bg-indigo-500',
  TypeScript: 'bg-sky-500',
  JavaScript: 'bg-amber-400',
  'Jupyter Notebook': 'bg-orange-500',
  Kotlin: 'bg-violet-500',
  HTML: 'bg-rose-500',
};

export function CodeExplorerSection() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [hoveredRepo, setHoveredRepo] = useState(null);

  const filteredRepos = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GITHUB_REPOS.filter((repo) => {
      const matchesCat = category === 'All' || repo.category === category;
      const matchesQuery =
        !q ||
        repo.name.toLowerCase().includes(q) ||
        repo.description.toLowerCase().includes(q) ||
        repo.language.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [category, query]);

  return (
    <section id="repos" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <SectionHeader
        index="03"
        eyebrow="Open-Source Ledger"
        icon={<FolderGit2 className="h-3.5 w-3.5" />}
        title="GitHub Code Archive"
        subtitle={
          <>
            Curated public repositories from{' '}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-indigo-600 underline decoration-indigo-500/40 underline-offset-4 dark:text-indigo-400"
            >
              github.com/{PROFILE.handle}
            </a>{' '}
            — filter by domain or search stack, presented as a fast engineering ledger.
          </>
        }
        action={
          <a
            href={`${PROFILE.githubUrl}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-[#11131A] transition-colors hover:border-indigo-400 dark:border-zinc-800 dark:bg-[#10131C] dark:text-[#F3F1EA] dark:hover:border-indigo-500/60"
          >
            <Github className="h-4 w-4" />
            <span>View All 31 Repos</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
          </a>
        }
      />

      {/* Filter & Search Bar */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="tablist" aria-label="Filter repositories by category" className="flex flex-wrap gap-1.5">
          {REPO_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`relative rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'text-white'
                    : 'border border-zinc-300/80 bg-white/80 text-zinc-600 hover:text-zinc-950 dark:border-zinc-800 dark:bg-[#10131C] dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="repo-cat-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-indigo-600 dark:bg-indigo-500"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <label htmlFor="repo-search" className="sr-only">
            Filter repositories by name, description, or language
          </label>
          <input
            id="repo-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by repo or language..."
            className="w-full rounded-xl border border-zinc-300/80 bg-white py-2 pr-9 pl-9 text-sm text-[#11131A] placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none dark:border-zinc-800 dark:bg-[#10131C] dark:text-[#F3F1EA]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear repository search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Linear-style Interactive Ledger Table (No card grid!) */}
      {filteredRepos.length > 0 ? (
        <div className="overflow-hidden rounded-2xl border border-zinc-300/80 bg-white/80 dark:border-zinc-800 dark:bg-[#0D1017]/80">
          <div className="hidden grid-cols-[1.35fr_2fr_0.85fr_0.55fr_0.75fr] gap-4 border-b border-zinc-200 px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500 md:grid dark:border-zinc-800 dark:text-zinc-400">
            <span>Repository</span>
            <span>Summary</span>
            <span>Language</span>
            <span>Updated</span>
            <span className="text-right">Links</span>
          </div>

          <AnimatePresence mode="popLayout">
            {filteredRepos.map((repo) => {
              const isHovered = hoveredRepo === repo.name;
              return (
                <motion.div
                  layout
                  key={repo.name}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                  onMouseEnter={() => setHoveredRepo(repo.name)}
                  onMouseLeave={() => setHoveredRepo(null)}
                  className="relative grid grid-cols-1 items-center gap-2 border-b border-zinc-200/80 px-5 py-4 last:border-b-0 md:grid-cols-[1.35fr_2fr_0.85fr_0.55fr_0.75fr] md:gap-4 dark:border-zinc-800/80"
                >
                  {isHovered && (
                    <motion.span
                      layoutId="repo-row-hover"
                      transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                      className="pointer-events-none absolute inset-0 bg-indigo-500/[0.05] dark:bg-indigo-500/[0.08]"
                    />
                  )}

                  <div className="relative z-10 min-w-0">
                    <div className="flex items-center gap-2">
                      <a
                        href={repo.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="truncate font-mono text-sm font-semibold text-[#11131A] hover:text-indigo-600 dark:text-[#F3F1EA] dark:hover:text-indigo-300"
                      >
                        {repo.name}
                      </a>
                      {repo.stars ? (
                        <span className="inline-flex items-center gap-0.5 font-mono text-[11px] text-amber-600 dark:text-amber-400">
                          <Star className="h-3 w-3 fill-current" />
                          {repo.stars}
                        </span>
                      ) : null}
                    </div>
                    <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-500">
                      {repo.category}
                    </span>
                  </div>

                  <p className="relative z-10 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {repo.description}
                  </p>

                  <div className="relative z-10 flex items-center gap-2 font-mono text-xs text-zinc-700 dark:text-zinc-300">
                    <span
                      className={`h-2.5 w-2.5 shrink-0 rounded-full ${LANG_COLORS[repo.language] ?? 'bg-zinc-400'}`}
                    />
                    <span className="truncate">{repo.language}</span>
                  </div>

                  <div className="relative z-10 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    {repo.updated}
                  </div>

                  <div className="relative z-10 flex items-center gap-3 md:justify-end">
                    {repo.liveUrl && (
                      <a
                        href={repo.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-md bg-amber-500/12 px-2 py-1 font-mono text-[11px] font-medium text-amber-700 hover:bg-amber-500/20 dark:text-amber-300"
                      >
                        Demo <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                    <a
                      href={repo.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-indigo-600 hover:underline dark:text-indigo-400"
                    >
                      Repo <Github className="h-3 w-3" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-white/60 p-10 text-center dark:border-zinc-800 dark:bg-[#0D1017]/50">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            No repositories match{' '}
            <span className="font-mono font-semibold">&ldquo;{query}&rdquo;</span> in {category}.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('All');
              setQuery('');
            }}
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#11131A] hover:bg-zinc-100 dark:border-zinc-700 dark:bg-[#10131C] dark:text-[#F3F1EA] dark:hover:bg-zinc-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset filters</span>
          </button>
        </div>
      )}
    </section>
  );
}
