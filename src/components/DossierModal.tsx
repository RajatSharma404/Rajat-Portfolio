import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, ExternalLink, Printer, X } from 'lucide-react'
import { EXPERIENCES, HONORS, PROFILE, PROJECTS } from '@/data/portfolioData'

interface DossierModalProps {
  open: boolean
  onClose: () => void
}

export function DossierModal({ open, onClose }: DossierModalProps) {
  const [view, setView] = useState<'resume' | 'pdf' | 'benchmarks'>('resume')

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[105] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          data-lenis-prevent
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="no-print fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            data-lenis-prevent
            className="relative z-10 flex max-h-[88vh] w-full max-w-4xl flex-col border border-[var(--rule-strong)] bg-[var(--bg)] text-[var(--ink)] shadow-2xl"
          >
            <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-[var(--rule)] bg-[var(--bg-elevated)] px-5 py-3.5">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setView('resume')}
                  className={`px-3 py-1 font-mono-tech text-[11px] uppercase tracking-[0.12em] ${
                    view === 'resume'
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                      : 'border border-[var(--rule)] text-[var(--ink-muted)]'
                  }`}
                >
                  Full-Stack Dossier
                </button>
                <button
                  type="button"
                  onClick={() => setView('pdf')}
                  className={`px-3 py-1 font-mono-tech text-[11px] uppercase tracking-[0.12em] ${
                    view === 'pdf'
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                      : 'border border-[var(--rule)] text-[var(--ink-muted)]'
                  }`}
                >
                  Resume PDF View
                </button>
                <button
                  type="button"
                  onClick={() => setView('benchmarks')}
                  className={`px-3 py-1 font-mono-tech text-[11px] uppercase tracking-[0.12em] ${
                    view === 'benchmarks'
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                      : 'border border-[var(--rule)] text-[var(--ink-muted)]'
                  }`}
                >
                  Verified Telemetry
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={PROFILE.resumeUrl}
                  download="Rajat_Sharma_FullStack_Developer.pdf"
                  className="inline-flex items-center gap-1.5 border border-[var(--accent)] bg-[var(--accent)] px-3 py-1.5 font-mono-tech text-[11px] text-[var(--accent-ink)]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PDF</span>
                </a>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[var(--rule-strong)] bg-[var(--bg-panel)] px-3 py-1.5 font-mono-tech text-[11px] text-[var(--ink)] hover:border-[var(--accent)]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">New Tab</span>
                </a>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 border border-[var(--rule-strong)] bg-[var(--bg-panel)] px-3 py-1.5 font-mono-tech text-[11px] text-[var(--ink)] hover:border-[var(--accent)]"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Print</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close dossier"
                  className="flex h-8 w-8 items-center justify-center border border-[var(--rule)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              data-lenis-prevent
              className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-6 md:p-8"
            >
              {view === 'pdf' ? (
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between font-mono-tech text-xs text-[var(--ink-muted)]">
                    <span>Rajat_Sharma_FullStack_Developer.pdf</span>
                    <a
                      href={PROFILE.resumeUrl}
                      download="Rajat_Sharma_FullStack_Developer.pdf"
                      className="text-[var(--accent)] underline"
                    >
                      Direct Download ↗
                    </a>
                  </div>
                  <object
                    data={PROFILE.resumeUrl}
                    type="application/pdf"
                    aria-label="Rajat Sharma Full-Stack Developer Resume PDF"
                    className="h-[68vh] w-full border border-[var(--rule-strong)] bg-[var(--bg-elevated)]"
                  >
                    <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
                      <p className="font-mono-tech text-xs text-[var(--ink-secondary)]">
                        Inline PDF preview is unavailable in this browser environment.
                      </p>
                      <div className="flex flex-wrap gap-3">
                        <a
                          href={PROFILE.resumeUrl}
                          download="Rajat_Sharma_FullStack_Developer.pdf"
                          className="inline-flex items-center gap-2 border border-[var(--accent)] bg-[var(--accent)] px-4 py-2 font-mono-tech text-xs text-[var(--accent-ink)]"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>Download PDF</span>
                        </a>
                        <a
                          href={PROFILE.resumeUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 border border-[var(--rule-strong)] bg-[var(--bg-panel)] px-4 py-2 font-mono-tech text-xs text-[var(--ink)]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Open in New Tab</span>
                        </a>
                      </div>
                    </div>
                  </object>
                </div>
              ) : view === 'resume' ? (
                <div className="space-y-6 text-sm">
                  <div className="border-b border-[var(--rule-strong)] pb-4">
                    <h2 className="font-display text-3xl font-extrabold uppercase">
                      {PROFILE.name}
                    </h2>
                    <div className="mt-1 font-mono-tech text-xs text-[var(--accent)]">
                      {PROFILE.roleHeadline} · {PROFILE.location}
                    </div>
                    <div className="mt-2 flex flex-wrap gap-3 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                      <span>{PROFILE.email}</span>
                      <span>·</span>
                      <span>{PROFILE.phone}</span>
                      <span>·</span>
                      <span>github.com/RajatSharma404</span>
                      <span>·</span>
                      <span>dsa-ready.vercel.app</span>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                      EXPERIENCE
                    </h3>
                    <div className="mt-3 space-y-4">
                      {EXPERIENCES.map((e) => (
                        <div key={e.id}>
                          <div className="flex flex-wrap justify-between font-semibold">
                            <span>
                              {e.company} — {e.role}
                            </span>
                            <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                              {e.period}
                            </span>
                          </div>
                          <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs text-[var(--ink-secondary)]">
                            {e.highlights.map((h) => (
                              <li key={h}>{h}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                      FLAGSHIP FULL-STACK &amp; AI SYSTEMS
                    </h3>
                    <div className="mt-3 space-y-3">
                      {PROJECTS.slice(0, 5).map((p) => (
                        <div key={p.id}>
                          <div className="flex flex-wrap justify-between font-semibold">
                            <span>
                              {p.title} ({p.heroMetric})
                            </span>
                            <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                              {p.stack.slice(0, 5).join(' · ')}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">{p.summary}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-4 border-t border-[var(--rule)] pt-4 sm:grid-cols-2">
                    <div>
                      <h3 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                        EDUCATION
                      </h3>
                      <p className="mt-1 text-xs font-semibold">{PROFILE.education.institution}</p>
                      <p className="text-xs text-[var(--ink-secondary)]">
                        {PROFILE.education.degree} ({PROFILE.education.period}) · CGPA{' '}
                        {PROFILE.education.cgpa}
                      </p>
                    </div>
                    <div>
                      <h3 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                        HONORS
                      </h3>
                      <ul className="mt-1 space-y-1 text-xs text-[var(--ink-secondary)]">
                        {HONORS.map((h) => (
                          <li key={h.code}>
                            <strong>{h.title}:</strong> {h.detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
                      MEASURED SYSTEM PROOF
                    </div>
                    <h3 className="mt-1 font-display text-2xl font-bold">
                      Verified Benchmarks Across Codebases
                    </h3>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {PROJECTS.slice(0, 6).map((p) => (
                      <div
                        key={p.id}
                        className="border border-[var(--rule-strong)] bg-[var(--bg-elevated)] p-4"
                      >
                        <div className="flex items-baseline justify-between">
                          <span className="font-display text-base font-bold text-[var(--ink)]">
                            {p.title}
                          </span>
                          <span className="font-mono-tech text-sm font-medium text-[var(--accent)]">
                            {p.heroMetric}
                          </span>
                        </div>
                        <p className="mt-1 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                          {p.heroMetricLabel}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {p.metrics.slice(0, 2).map((m) => (
                            <span
                              key={m.label}
                              className="border border-[var(--rule)] bg-[var(--bg-panel)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--ink-secondary)]"
                            >
                              {m.label}: {m.value}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
