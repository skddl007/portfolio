import { useState } from 'react';
import { ArrowUpRight, Check, Code2, Copy, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SpotlightSurface } from './MotionPrimitives';

const INQUIRY_TYPES = [
  {
    id: 'freelance-saas',
    label: 'Freelance SaaS / MVP',
    subject: 'Freelance Project Inquiry — SaaS / Full-Stack MVP',
  },
  {
    id: 'ai-agents',
    label: 'AI Agents / LLM Pipeline',
    subject: 'Freelance Project Inquiry — AI Agents / LLM Systems',
  },
  {
    id: 'backend',
    label: 'FastAPI / Cloud Backend',
    subject: 'Freelance Project Inquiry — Backend & Cloud Architecture',
  },
  {
    id: 'fulltime',
    label: 'Full-Time SWE Role',
    subject: 'Software Engineering Opportunity (May 2027)',
  },
];

export function Footer() {
  const [selectedType, setSelectedType] = useState(INQUIRY_TYPES[0]);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(selectedType.subject)}`;

  return (
    <footer
      id="contact"
      className="border-t border-zinc-300/70 bg-[#F6F4EE] dark:border-zinc-800/80 dark:bg-[#07080D]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SpotlightSurface
          spotlightColor="rgba(99, 102, 241, 0.14)"
          className="rounded-3xl border border-zinc-300/80 bg-white p-6 sm:p-10 dark:border-zinc-800 dark:bg-[#0E1119]"
        >
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                <span className="h-2 w-2 rounded-full bg-amber-500" />
                <span>Freelance &amp; Engineering Collaboration</span>
              </div>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#11131A] sm:text-4xl dark:text-[#F3F1EA]">
                Have a project in mind? Let&apos;s{' '}
                <span className="font-serif-editorial italic font-normal text-indigo-600 dark:text-indigo-400">
                  ship it
                </span>
                .
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                Available for freelance SaaS builds, AI/LLM agent integrations, and FastAPI/React
                consulting — as well as full-time Software Engineering roles starting May 2027.
              </p>

              {/* Inquiry Topic Selector */}
              <div className="mt-5">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Select topic to pre-fill inquiry
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {INQUIRY_TYPES.map((item) => {
                    const active = item.id === selectedType.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedType(item)}
                        className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                          active
                            ? 'bg-indigo-600 text-white dark:bg-indigo-500'
                            : 'border border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-indigo-400 dark:border-zinc-800 dark:bg-[#07080D] dark:text-zinc-300'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:min-w-[280px]">
              <a
                href={mailtoHref}
                className="inline-flex items-center justify-between gap-3 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition-colors hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400"
              >
                <span className="inline-flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <span>Email for {selectedType.label}</span>
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-300 bg-zinc-50 px-3 py-2.5 font-mono text-xs font-medium text-zinc-700 transition-colors hover:border-indigo-400 dark:border-zinc-800 dark:bg-[#07080D] dark:text-zinc-300"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-amber-500" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-indigo-500" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>

                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-300 bg-zinc-50 px-3 py-2.5 font-mono text-xs font-medium text-zinc-700 transition-colors hover:border-indigo-400 dark:border-zinc-800 dark:bg-[#07080D] dark:text-zinc-300"
                >
                  <Phone className="h-3.5 w-3.5 text-amber-500" />
                  <span>Call / WhatsApp</span>
                </a>
              </div>

              <div className="text-center font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                {PROFILE.email} · {PROFILE.phone}
              </div>
            </div>
          </div>
        </SpotlightSurface>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-zinc-300/70 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center dark:border-zinc-800 dark:text-zinc-400">
          <div>
            © {new Date().getFullYear()} {PROFILE.name} (@{PROFILE.handle}) · Gurugram, India
          </div>
          <div className="flex items-center gap-4">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-indigo-600 dark:hover:text-indigo-300"
            >
              <Github className="h-3.5 w-3.5" /> GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-indigo-600 dark:hover:text-indigo-300"
            >
              <Linkedin className="h-3.5 w-3.5" /> LinkedIn
            </a>
            <a
              href={PROFILE.leetcodeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-indigo-600 dark:hover:text-indigo-300"
            >
              <Code2 className="h-3.5 w-3.5" /> LeetCode
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
