import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ExternalLink,
  Globe,
  Loader2,
  Lock,
  Maximize2,
  Monitor,
  RotateCw,
  Smartphone,
  X,
} from 'lucide-react';
import { EASE_OUT_EXPO } from './MotionPrimitives';

const DESKTOP_WIDTH = 1280;
const DESKTOP_HEIGHT = 800;
const MOBILE_WIDTH = 390;
const MOBILE_HEIGHT = 740;

/**
 * Normalizes a live deployment URL for iframe embedding where platforms require
 * an explicit embed flag (e.g. Streamlit Community Cloud).
 */
export function getEmbedUrl(url) {
  if (!url) return '';
  try {
    const parsed = new URL(url);
    if (parsed.hostname.endsWith('streamlit.app') && !parsed.searchParams.has('embed')) {
      parsed.searchParams.set('embed', 'true');
      return parsed.toString();
    }
    return url;
  } catch {
    return url;
  }
}

function getDisplayHost(url) {
  try {
    const parsed = new URL(url);
    return parsed.hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

export function LiveSitePreview({ project, compact = false, onExpand }) {
  const containerRef = useRef(null);
  const [viewportMode, setViewportMode] = useState('desktop');
  const [containerWidth, setContainerWidth] = useState(compact ? 320 : 520);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [slowLoadHint, setSlowLoadHint] = useState(false);

  const embedUrl = getEmbedUrl(project?.liveUrl);
  const hostLabel = getDisplayHost(project?.liveUrl);

  useEffect(() => {
    setIsLoading(true);
    setSlowLoadHint(false);
    const timer = setTimeout(() => {
      setSlowLoadHint(true);
    }, 6500);
    return () => clearTimeout(timer);
  }, [embedUrl, reloadNonce]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateWidth = () => {
      if (el.clientWidth > 0) {
        setContainerWidth(el.clientWidth);
      }
    };

    updateWidth();

    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!project?.liveUrl) return null;

  const isDesktop = viewportMode === 'desktop';
  const targetWidth = isDesktop ? DESKTOP_WIDTH : MOBILE_WIDTH;
  const targetHeight = isDesktop ? DESKTOP_HEIGHT : MOBILE_HEIGHT;

  const desktopScale = Math.min(1, containerWidth / DESKTOP_WIDTH);
  const mobileMaxHeight = compact ? 260 : 340;
  const mobileScale = Math.min(mobileMaxHeight / MOBILE_HEIGHT, containerWidth / MOBILE_WIDTH);

  const scale = isDesktop ? desktopScale : mobileScale;
  const scaledHeight = Math.max(200, Math.round(targetHeight * scale));
  const scaledWidth = Math.round(targetWidth * scale);

  return (
    <div className="mt-4 overflow-hidden rounded-xl border border-zinc-300/90 bg-zinc-100/80 shadow-inner dark:border-zinc-800 dark:bg-[#07080D]">
      {/* Mini Browser Chrome Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 bg-zinc-50 px-3 py-2 dark:border-zinc-800 dark:bg-[#0B0D14]">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-emerald-500/12 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            LIVE
          </span>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            title={project.liveUrl}
            className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2.5 py-1 font-mono text-[11px] text-zinc-600 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-zinc-800 dark:bg-[#07080D] dark:text-zinc-300 dark:hover:border-indigo-500/60 dark:hover:text-indigo-300"
          >
            <Lock className="h-3 w-3 shrink-0 text-emerald-500" />
            <span className="truncate">{hostLabel}</span>
          </a>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {!compact && (
            <div
              role="group"
              aria-label="Preview viewport size"
              className="mr-1 inline-flex rounded-md border border-zinc-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-[#07080D]"
            >
              <button
                type="button"
                onClick={() => setViewportMode('desktop')}
                title="Desktop viewport"
                aria-label="Desktop viewport"
                aria-pressed={isDesktop}
                className={`rounded p-1 transition-colors ${
                  isDesktop
                    ? 'bg-indigo-600 text-white dark:bg-indigo-500'
                    : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                }`}
              >
                <Monitor className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={() => setViewportMode('mobile')}
                title="Mobile viewport"
                aria-label="Mobile viewport"
                aria-pressed={!isDesktop}
                className={`rounded p-1 transition-colors ${
                  !isDesktop
                    ? 'bg-indigo-600 text-white dark:bg-indigo-500'
                    : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                }`}
              >
                <Smartphone className="h-3 w-3" />
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setReloadNonce((n) => n + 1)}
            title="Reload live preview"
            aria-label="Reload live preview"
            className="rounded-md border border-zinc-200 bg-white p-1.5 text-zinc-600 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-zinc-800 dark:bg-[#07080D] dark:text-zinc-300 dark:hover:border-indigo-500/60 dark:hover:text-indigo-300"
          >
            <RotateCw className={`h-3 w-3 ${isLoading ? 'animate-spin' : ''}`} />
          </button>

          {onExpand && (
            <button
              type="button"
              onClick={onExpand}
              title="Expand interactive preview"
              aria-label="Expand interactive preview"
              className="rounded-md border border-zinc-200 bg-white p-1.5 text-zinc-600 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-zinc-800 dark:bg-[#07080D] dark:text-zinc-300 dark:hover:border-indigo-500/60 dark:hover:text-indigo-300"
            >
              <Maximize2 className="h-3 w-3" />
            </button>
          )}
        </div>
      </div>

      {/* Scaled Live Iframe Viewport */}
      <div
        ref={containerRef}
        className="relative flex w-full items-center justify-center overflow-hidden bg-zinc-200/70 dark:bg-[#05060A]"
        style={{ height: `${scaledHeight}px` }}
      >
        <div
          className={`relative overflow-hidden bg-white ${
            !isDesktop ? 'rounded-xl border border-zinc-300 shadow-lg dark:border-zinc-700' : ''
          }`}
          style={{
            width: `${scaledWidth}px`,
            height: `${scaledHeight}px`,
          }}
        >
          <iframe
            key={`${embedUrl}-${reloadNonce}`}
            src={embedUrl}
            title={`${project.title} live preview`}
            loading="lazy"
            onLoad={() => setIsLoading(false)}
            referrerPolicy="no-referrer-when-downgrade"
            allow="clipboard-read; clipboard-write; geolocation"
            style={{
              width: `${targetWidth}px`,
              height: `${targetHeight}px`,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
            }}
            className="border-0 bg-white"
          />
        </div>

        {/* Loading Overlay */}
        <AnimatePresence>
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2.5 bg-zinc-100/90 px-4 text-center backdrop-blur-[2px] dark:bg-[#07080D]/90"
            >
              <Loader2 className="h-5 w-5 animate-spin text-indigo-500" />
              <div>
                <p className="font-mono text-xs font-medium text-zinc-800 dark:text-zinc-200">
                  Loading live deployment...
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  {hostLabel}
                </p>
              </div>
              {slowLoadHint && (
                <p className="max-w-xs font-mono text-[10px] text-amber-700 dark:text-amber-300">
                  Still connecting — free-tier instances may take a few seconds to wake up.
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Subtle Footer Helper */}
      <div className="flex items-center justify-between gap-2 border-t border-zinc-200 bg-zinc-50/90 px-3 py-1.5 font-mono text-[10px] text-zinc-500 dark:border-zinc-800 dark:bg-[#0B0D14] dark:text-zinc-400">
        <span className="flex items-center gap-1.5 truncate">
          <Globe className="h-3 w-3 shrink-0 text-indigo-500" />
          <span className="truncate">Interactive live site · Scroll &amp; click inside</span>
        </span>
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex shrink-0 items-center gap-1 font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
        >
          <span>Pop out</span>
          <ExternalLink className="h-2.5 w-2.5" />
        </a>
      </div>
    </div>
  );
}

export function LivePreviewModal({ project, onClose }) {
  const shouldReduceMotion = useReducedMotion();
  const [reloadNonce, setReloadNonce] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const embedUrl = getEmbedUrl(project?.liveUrl);
  const hostLabel = getDisplayHost(project?.liveUrl);

  useEffect(() => {
    setIsLoading(true);
  }, [embedUrl, reloadNonce]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} interactive live preview`}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[86vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-zinc-300 bg-white shadow-2xl dark:border-zinc-800 dark:bg-[#0B0D14]"
          >
            {/* Modal Browser Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 bg-zinc-50 px-4 py-3 dark:border-zinc-800 dark:bg-[#0E1119]">
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-emerald-500/12 px-2 py-1 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  LIVE
                </span>
                <div className="min-w-0">
                  <div className="truncate font-display text-sm font-bold text-[#11131A] dark:text-[#F3F1EA]">
                    {project.title}
                  </div>
                  <div className="truncate font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    {project.liveUrl}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setReloadNonce((n) => n + 1)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-[#10131C] dark:text-zinc-200 dark:hover:bg-zinc-800"
                >
                  <RotateCw className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                  <span className="hidden sm:inline">Reload</span>
                </button>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Open in New Tab</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close live preview modal"
                  className="rounded-lg border border-zinc-300 bg-white p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-700 dark:bg-[#10131C] dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Modal Iframe Body */}
            <div className="relative flex-1 bg-white">
              <iframe
                key={`modal-${embedUrl}-${reloadNonce}`}
                src={embedUrl}
                title={`${project.title} full live preview`}
                onLoad={() => setIsLoading(false)}
                referrerPolicy="no-referrer-when-downgrade"
                allow="clipboard-read; clipboard-write; geolocation"
                className="h-full w-full border-0 bg-white"
              />
              {isLoading && (
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 bg-zinc-100/90 dark:bg-[#07080D]/90">
                  <Loader2 className="h-6 w-6 animate-spin text-indigo-500" />
                  <span className="font-mono text-xs text-zinc-600 dark:text-zinc-300">
                    Connecting to {hostLabel}...
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
