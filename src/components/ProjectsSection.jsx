import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Award,
  Check,
  Code2,
  Copy,
  ExternalLink,
  Github,
  Layers,
  Loader2,
  Terminal,
} from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import { LivePreviewModal, LiveSitePreview } from './LiveSitePreview';
import { EASE_OUT_EXPO, SectionHeader, SpotlightSurface } from './MotionPrimitives';

const CATEGORIES = ['All', 'SaaS & Systems', 'AI & Agents', 'Full-Stack', 'ML & Systems'];

export function ProjectsSection() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeId, setActiveId] = useState(FEATURED_PROJECTS[0].id);
  const [previewReadyId, setPreviewReadyId] = useState(FEATURED_PROJECTS[0].id);
  const [stageTab, setStageTab] = useState(
    FEATURED_PROJECTS[0]?.liveUrl ? 'live' : 'overview',
  );
  const [copied, setCopied] = useState(false);
  const [expandedProject, setExpandedProject] = useState(null);

  const filtered = useMemo(
    () =>
      selectedCategory === 'All'
        ? FEATURED_PROJECTS
        : FEATURED_PROJECTS.filter((p) => p.category === selectedCategory),
    [selectedCategory],
  );

  useEffect(() => {
    if (!filtered.some((p) => p.id === activeId) && filtered[0]) {
      setActiveId(filtered[0].id);
      setPreviewReadyId(filtered[0].id);
      setStageTab(filtered[0].liveUrl ? 'live' : 'overview');
    }
  }, [filtered, activeId]);

  const activeProject = filtered.find((p) => p.id === activeId) || filtered[0];

  const stageTabs = useMemo(() => {
    if (!activeProject) return [];
    const tabs = [];
    if (activeProject.liveUrl) {
      tabs.push({ id: 'live', label: 'Live Preview', isLive: true });
    }
    tabs.push({ id: 'overview', label: 'Architecture' });
    if (activeProject.architecture) {
      tabs.push({ id: 'code', label: 'Code Pattern' });
    }
    return tabs;
  }, [activeProject]);

  useEffect(() => {
    setCopied(false);
    if (!activeProject) return;
    if (stageTab === 'live' && !activeProject.liveUrl) {
      setStageTab('overview');
    } else if (stageTab === 'code' && !activeProject.architecture) {
      setStageTab(activeProject.liveUrl ? 'live' : 'overview');
    }
  }, [activeProject, stageTab]);

  // Debounce iframe loading while hovering across rows so quick pointer sweeps don't spam network requests
  useEffect(() => {
    if (!activeId || previewReadyId === activeId) return;
    const timer = setTimeout(() => {
      setPreviewReadyId(activeId);
    }, 320);
    return () => clearTimeout(timer);
  }, [activeId, previewReadyId]);

  const handleSelectProject = (project) => {
    setActiveId(project.id);
    setPreviewReadyId(project.id);
    setStageTab(project.liveUrl ? 'live' : 'overview');
  };

  const handleCopy = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section
      id="projects"
      className="border-y border-zinc-300/70 bg-white/40 dark:border-zinc-800/80 dark:bg-[#0B0D14]/60"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <SectionHeader
          index="02"
          eyebrow="Selected Works · Interactive Showcase"
          icon={<Layers className="h-3.5 w-3.5" />}
          title="Shipped Projects &amp; Systems"
          subtitle="Select or hover any project in the index to inspect its architecture, live deployment, and core implementation patterns on the interactive stage."
          action={
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-1.5"
            >
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`relative rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'text-white'
                        : 'border border-zinc-300/80 bg-white/80 text-zinc-600 hover:text-zinc-950 dark:border-zinc-800 dark:bg-[#10131C] dark:text-zinc-400 dark:hover:text-zinc-100'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="proj-cat-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-indigo-600 dark:bg-indigo-500"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          }
        />

        {/* Editorial Split-Screen Sticky Showcase (No card grids!) */}
        <div className="grid items-start gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          {/* Left: Interactive Numbered Project Index */}
          <div className="border-t border-zinc-300/80 dark:border-zinc-800">
            {filtered.map((project, idx) => {
              const isActive = project.id === activeProject?.id;
              return (
                <div
                  key={project.id}
                  className="border-b border-zinc-300/80 dark:border-zinc-800"
                >
                  <button
                    type="button"
                    onClick={() => handleSelectProject(project)}
                    onMouseEnter={() => setActiveId(project.id)}
                    aria-expanded={isActive}
                    className="group relative flex w-full items-center justify-between gap-4 py-4 pr-3 pl-2 text-left transition-colors"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="active-project-row"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-y-1 inset-x-0 rounded-xl bg-indigo-500/8 dark:bg-indigo-500/12"
                      />
                    )}
                    {isActive && (
                      <motion.span
                        layoutId="active-project-bar"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute top-2.5 bottom-2.5 left-0 w-[3px] rounded-full bg-gradient-to-b from-indigo-500 to-amber-500"
                      />
                    )}

                    <div className="relative z-10 flex min-w-0 items-baseline gap-4 pl-3">
                      <span
                        className={`font-mono text-xs transition-colors ${
                          isActive
                            ? 'font-semibold text-amber-600 dark:text-amber-400'
                            : 'text-zinc-400 dark:text-zinc-500'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`font-display text-lg font-bold tracking-tight transition-colors sm:text-xl ${
                              isActive
                                ? 'text-indigo-700 dark:text-indigo-300'
                                : 'text-[#11131A] group-hover:text-indigo-600 dark:text-[#F3F1EA] dark:group-hover:text-indigo-300'
                            }`}
                          >
                            {project.title}
                          </span>
                          {project.liveUrl && (
                            <span className="rounded bg-amber-500/12 px-1.5 py-0.5 font-mono text-[10px] font-medium text-amber-700 dark:text-amber-300">
                              LIVE
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 truncate text-xs text-zinc-500 dark:text-zinc-400">
                          {project.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="relative z-10 flex shrink-0 items-center gap-2">
                      <span className="hidden font-mono text-[11px] text-zinc-400 sm:inline">
                        {project.category}
                      </span>
                      <ArrowRight
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isActive
                            ? 'translate-x-0.5 text-indigo-600 dark:text-indigo-400'
                            : 'text-zinc-400 group-hover:translate-x-0.5'
                        }`}
                      />
                    </div>
                  </button>

                  {/* Mobile-only inline drawer when selected */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                        className="overflow-hidden lg:hidden"
                      >
                        <div className="space-y-3 px-4 pb-5 pt-1">
                          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                            {project.description}
                          </p>
                          {project.liveUrl && (
                            <LiveSitePreview
                              project={project}
                              compact
                              onExpand={() => setExpandedProject(project)}
                            />
                          )}
                          <div className="flex flex-wrap gap-1.5">
                            {project.techStack.map((t) => (
                              <span
                                key={t}
                                className="rounded-md border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-[#10131C] dark:text-zinc-300"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                          <div className="flex flex-wrap gap-2 pt-1">
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white"
                              >
                                <ExternalLink className="h-3.5 w-3.5" /> Live Site
                              </a>
                            )}
                            {project.githubUrl && (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 rounded-lg border border-zinc-300 px-3 py-1.5 text-xs font-semibold text-zinc-800 dark:border-zinc-700 dark:text-zinc-200"
                              >
                                <Github className="h-3.5 w-3.5" /> Code
                              </a>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right: Sticky Live Preview Stage (Desktop) */}
          {activeProject && (
            <div className="hidden lg:sticky lg:top-24 lg:block">
              <SpotlightSurface
                spotlightColor="rgba(129, 140, 248, 0.14)"
                className="rounded-2xl border border-zinc-300/80 bg-white shadow-xl shadow-indigo-950/5 dark:border-zinc-800 dark:bg-[#0E1119] dark:shadow-black/50"
              >
                {/* Stage Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-indigo-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-indigo-700 dark:text-indigo-300">
                      {activeProject.category}
                    </span>
                    {activeProject.badge && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-amber-500/12 px-2.5 py-1 text-[11px] font-medium text-amber-700 dark:text-amber-300">
                        <Award className="h-3 w-3" />
                        {activeProject.badge}
                      </span>
                    )}
                  </div>

                  {stageTabs.length > 1 && (
                    <div
                      role="tablist"
                      aria-label="Inspect project view"
                      className="inline-flex rounded-lg border border-zinc-200 bg-zinc-50 p-0.5 dark:border-zinc-800 dark:bg-[#07080D]"
                    >
                      {stageTabs.map((tab) => {
                        const active = stageTab === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => {
                              setPreviewReadyId(activeProject.id);
                              setStageTab(tab.id);
                            }}
                            className={`relative inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                              active
                                ? 'text-white'
                                : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-200'
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="stage-view-pill"
                                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                                className="absolute inset-0 rounded-md bg-indigo-600 dark:bg-indigo-500"
                              />
                            )}
                            {tab.isLive && (
                              <span
                                className={`relative z-10 h-1.5 w-1.5 rounded-full ${
                                  active ? 'bg-emerald-300' : 'bg-emerald-500'
                                }`}
                              />
                            )}
                            <span className="relative z-10">{tab.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Stage Animated Content */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeProject.id}-${stageTab}`}
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                    className="p-6"
                  >
                    <h3 className="font-display text-2xl font-bold text-[#11131A] dark:text-[#F3F1EA]">
                      {activeProject.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-indigo-600 dark:text-indigo-400">
                      {activeProject.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                      {activeProject.description}
                    </p>

                    {stageTab === 'live' && activeProject.liveUrl ? (
                      previewReadyId === activeProject.id ? (
                        <LiveSitePreview
                          project={activeProject}
                          onExpand={() => setExpandedProject(activeProject)}
                        />
                      ) : (
                        <div className="mt-4 flex h-[340px] flex-col items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-[#07080D]">
                          <Loader2 className="h-5 w-5 animate-spin text-indigo-500" />
                          <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                            Preparing live preview...
                          </span>
                        </div>
                      )
                    ) : stageTab === 'code' && activeProject.architecture ? (
                      <div className="mt-5 overflow-hidden rounded-xl border border-zinc-800 bg-[#07080D]">
                        <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2.5">
                          <span className="inline-flex items-center gap-2 font-mono text-xs text-zinc-300">
                            <Terminal className="h-3.5 w-3.5 text-amber-400" />
                            {activeProject.architecture.codeSnippetTitle}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopy(activeProject.architecture.codeSnippet)}
                            className="inline-flex items-center gap-1 rounded border border-zinc-700 px-2 py-1 font-mono text-[11px] text-zinc-300 hover:border-zinc-600 hover:text-white"
                          >
                            {copied ? (
                              <>
                                <Check className="h-3 w-3 text-amber-400" /> Copied
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" /> Copy
                              </>
                            )}
                          </button>
                        </div>
                        <pre className="max-h-72 overflow-auto p-4 font-mono text-xs leading-relaxed text-indigo-200">
                          <code>{activeProject.architecture.codeSnippet}</code>
                        </pre>
                      </div>
                    ) : (
                      <>
                        {activeProject.architecture && (
                          <div className="mt-5 rounded-xl border border-zinc-200 bg-zinc-50/90 p-4 dark:border-zinc-800 dark:bg-[#07080D]/90">
                            <div className="mb-2.5 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                              <Code2 className="h-3.5 w-3.5 text-indigo-500" />
                              <span>System Pipeline Flow</span>
                            </div>
                            <div className="space-y-2">
                              {activeProject.architecture.flow.map((step, i) => (
                                <div key={step} className="flex items-center gap-2.5 font-mono text-xs">
                                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-500/15 text-[10px] font-bold text-indigo-600 dark:text-indigo-300">
                                    {i + 1}
                                  </span>
                                  <span className="text-zinc-800 dark:text-zinc-200">{step}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        <ul className="mt-5 space-y-2">
                          {activeProject.highlights.map((h) => (
                            <li
                              key={h}
                              className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}

                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-zinc-200 pt-4 dark:border-zinc-800">
                      {activeProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-[#07080D] dark:text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2.5">
                      {activeProject.liveUrl && (
                        <a
                          href={activeProject.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Open Live Site</span>
                        </a>
                      )}
                      {activeProject.githubUrl && (
                        <a
                          href={activeProject.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-[#11131A] hover:bg-zinc-100 dark:border-zinc-700 dark:bg-[#10131C] dark:text-[#F3F1EA] dark:hover:bg-zinc-800"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>Source Code</span>
                        </a>
                      )}
                      {activeProject.secondaryGithubUrl && (
                        <a
                          href={activeProject.secondaryGithubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-[#11131A] hover:bg-zinc-100 dark:border-zinc-700 dark:bg-[#10131C] dark:text-[#F3F1EA] dark:hover:bg-zinc-800"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>Frontend Repo</span>
                        </a>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </SpotlightSurface>
            </div>
          )}
        </div>
      </div>
      <LivePreviewModal project={expandedProject} onClose={() => setExpandedProject(null)} />
    </section>
  );
}
