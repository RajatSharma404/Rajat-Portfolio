import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Code2, ExternalLink, X } from 'lucide-react'
import type { ProjectCaseStudy } from '@/data/portfolioData'
import { ProjectBlueprintVisual } from './ProjectBlueprintVisual'
import { tactileSound } from '@/lib/sound'

interface ProjectInspectorDrawerProps {
  project: ProjectCaseStudy | null
  allProjects: ProjectCaseStudy[]
  onClose: () => void
  onSwitchProject: (project: ProjectCaseStudy) => void
}

type DrawerTab = 'overview' | 'pipeline' | 'benchmarks'

export function ProjectInspectorDrawer({
  project,
  allProjects,
  onClose,
  onSwitchProject,
}: ProjectInspectorDrawerProps) {
  const [tab, setTab] = useState<DrawerTab>('overview')
  const [activeStageIdx, setActiveStageIdx] = useState(0)

  useEffect(() => {
    setTab('overview')
    setActiveStageIdx(0)
  }, [project?.id])

  useEffect(() => {
    if (!project) return
    const currentIdx = allProjects.findIndex((p) => p.id === project.id)

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight' && currentIdx >= 0) {
        onSwitchProject(allProjects[(currentIdx + 1) % allProjects.length])
      }
      if (e.key === 'ArrowLeft' && currentIdx >= 0) {
        onSwitchProject(allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length])
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [project, allProjects, onClose, onSwitchProject])

  const currentIdx = project ? allProjects.findIndex((p) => p.id === project.id) : -1
  const prevProj =
    currentIdx >= 0 ? allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length] : null
  const nextProj = currentIdx >= 0 ? allProjects[(currentIdx + 1) % allProjects.length] : null

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[95] flex justify-end" role="dialog" aria-modal="true">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            data-lenis-prevent
            className="relative z-10 flex h-full w-full max-w-3xl flex-col border-l border-[var(--rule-strong)] bg-[var(--bg)] text-[var(--ink)] shadow-2xl"
          >
            {/* Top Drawer Header */}
            <div className="flex items-center justify-between border-b border-[var(--rule)] bg-[var(--bg-elevated)] px-5 py-4 md:px-8">
              <div className="flex items-center gap-3 font-mono-tech text-xs">
                <span className="bg-[var(--accent)] px-2 py-0.5 text-[11px] font-medium text-[var(--accent-ink)]">
                  {project.index}
                </span>
                <span className="uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  {project.role} · {project.year}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {prevProj && (
                  <button
                    type="button"
                    onClick={() => {
                      tactileSound.playTick()
                      onSwitchProject(prevProj)
                    }}
                    title={`Previous: ${prevProj.title}`}
                    aria-label="Previous project"
                    className="flex h-8 w-8 items-center justify-center border border-[var(--rule)] bg-[var(--bg-panel)] text-[var(--ink-secondary)] hover:border-[var(--accent)] hover:text-[var(--ink)]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </button>
                )}
                {nextProj && (
                  <button
                    type="button"
                    onClick={() => {
                      tactileSound.playTick()
                      onSwitchProject(nextProj)
                    }}
                    title={`Next: ${nextProj.title}`}
                    aria-label="Next project"
                    className="flex h-8 w-8 items-center justify-center border border-[var(--rule)] bg-[var(--bg-panel)] text-[var(--ink-secondary)] hover:border-[var(--accent)] hover:text-[var(--ink)]"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project inspector"
                  className="ml-1 flex h-8 w-8 items-center justify-center border border-[var(--rule-strong)] bg-[var(--bg-panel)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div
              data-lenis-prevent
              className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 md:px-8"
            >
              <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-[var(--ink)] md:text-4xl">
                {project.title}
              </h2>
              <p className="mt-1 font-mono-tech text-xs text-[var(--accent)]">{project.subtitle}</p>

              {/* Drawer Mode Tabs */}
              <div className="mt-6 flex flex-wrap gap-2 border-b border-[var(--rule)] pb-3">
                {(
                  [
                    { id: 'overview', label: '01 · OVERVIEW & METRICS' },
                    { id: 'pipeline', label: '02 · INTERACTIVE PIPELINE' },
                    { id: 'benchmarks', label: '03 · BENCHMARKS & ADRS' },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      tactileSound.playTick()
                      setTab(t.id)
                    }}
                    className={`px-3 py-1.5 font-mono-tech text-[11px] tracking-[0.12em] transition-colors ${
                      tab === t.id
                        ? 'bg-[var(--ink)] text-[var(--bg)]'
                        : 'border border-[var(--rule)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {tab === 'overview' && (
                <div className="mt-6 space-y-6">
                  <ProjectBlueprintVisual kind={project.visualKind} />

                  <div className="grid grid-cols-2 gap-px border border-[var(--rule)] bg-[var(--rule)] sm:grid-cols-4">
                    {project.metrics.map((m) => (
                      <div key={m.label} className="bg-[var(--bg-panel)] p-3.5">
                        <div className="font-mono-tech text-lg font-semibold text-[var(--accent)]">
                          {m.value}
                        </div>
                        <div className="mt-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ink)]">
                          {m.label}
                        </div>
                        <div className="mt-1 text-[11px] text-[var(--ink-muted)]">{m.note}</div>
                      </div>
                    ))}
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="border border-[var(--rule)] bg-[var(--bg-elevated)] p-4">
                      <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                        FAILURE MODE / PROBLEM
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {project.problem}
                      </p>
                    </div>
                    <div className="border border-[var(--rule)] bg-[var(--bg-elevated)] p-4">
                      <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
                        ENGINEERED SOLUTION
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {project.solution}
                      </p>
                    </div>
                  </div>

                  <div>
                    <div className="mb-2.5 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                      PRODUCTION STACK
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[var(--rule-strong)] bg-[var(--bg-panel)] px-2.5 py-1 font-mono-tech text-xs text-[var(--ink)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {tab === 'pipeline' && (
                <div className="mt-6 space-y-5">
                  <p className="font-mono-tech text-xs text-[var(--ink-muted)]">
                    Select any execution stage below to inspect internal architecture &amp; guarantees:
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {project.pipeline.map((node, idx) => {
                      const active = activeStageIdx === idx
                      return (
                        <button
                          key={node.id}
                          type="button"
                          onClick={() => {
                            tactileSound.playTick()
                            setActiveStageIdx(idx)
                          }}
                          className={`border p-3.5 text-left transition-colors ${
                            active
                              ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                              : 'border-[var(--rule)] bg-[var(--bg-panel)] hover:border-[var(--rule-strong)]'
                          }`}
                        >
                          <div className="flex items-center justify-between font-mono-tech text-[11px]">
                            <span className={active ? 'text-[var(--accent)]' : 'text-[var(--ink)]'}>
                              {node.stage}
                            </span>
                            {node.metric && (
                              <span className="text-[10px] text-[var(--ok)]">{node.metric}</span>
                            )}
                          </div>
                          <div className="mt-1 font-mono-tech text-[10px] text-[var(--ink-muted)]">
                            {node.tech}
                          </div>
                        </button>
                      )
                    })}
                  </div>

                  {project.pipeline[activeStageIdx] && (
                    <div className="border border-[var(--rule-strong)] bg-[var(--bg-elevated)] p-5">
                      <div className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
                        STAGE SPEC // {project.pipeline[activeStageIdx].stage}
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--ink)]">
                        {project.pipeline[activeStageIdx].detail}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {tab === 'benchmarks' && (
                <div className="mt-6 space-y-6">
                  {project.benchmarks && project.benchmarks.length > 0 && (
                    <div className="space-y-4 border border-[var(--rule)] bg-[var(--bg-elevated)] p-5">
                      <div className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                        EMPIRICAL BENCHMARK COMPARISON
                      </div>
                      {project.benchmarks.map((b) => {
                        const maxVal = Math.max(b.ours, b.baseline)
                        const ourPct = Math.max(4, Math.round((b.ours / maxVal) * 100))
                        const basePct = Math.max(4, Math.round((b.baseline / maxVal) * 100))
                        return (
                          <div key={b.label} className="space-y-1.5">
                            <div className="flex justify-between font-mono-tech text-xs">
                              <span className="text-[var(--ink)]">{b.label}</span>
                              <span className="text-[var(--ink-muted)]">
                                {b.higherIsBetter ? 'Higher = Better' : 'Lower = Faster'}
                              </span>
                            </div>
                            <div className="space-y-1 font-mono-tech text-[11px]">
                              <div className="flex items-center gap-3">
                                <span className="w-20 text-[var(--accent)]">Engine</span>
                                <div className="h-3 flex-1 bg-[var(--bg-panel)]">
                                  <div
                                    className="h-full bg-[var(--accent)]"
                                    style={{ width: `${ourPct}%` }}
                                  />
                                </div>
                                <span className="w-20 text-right text-[var(--ink)]">
                                  {b.oursLabel}
                                </span>
                              </div>
                              <div className="flex items-center gap-3">
                                <span className="w-20 text-[var(--ink-muted)]">Baseline</span>
                                <div className="h-3 flex-1 bg-[var(--bg-panel)]">
                                  <div
                                    className="h-full bg-[var(--rule-strong)]"
                                    style={{ width: `${basePct}%` }}
                                  />
                                </div>
                                <span className="w-20 text-right text-[var(--ink-muted)]">
                                  {b.baselineLabel}
                                </span>
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}

                  <div className="space-y-3">
                    <div className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                      ARCHITECTURAL DECISION RECORDS (ADRS)
                    </div>
                    {project.engineeringDecisions.map((adr) => (
                      <div
                        key={adr.title}
                        className="border border-[var(--rule)] bg-[var(--bg-panel)] p-4"
                      >
                        <div className="font-mono-tech text-xs font-medium text-[var(--ink)]">
                          {adr.title}
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                          {adr.decision}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--rule)] bg-[var(--bg-elevated)] px-5 py-4 md:px-8">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                USE ← / → KEYS TO CYCLE BUILDS
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-[var(--rule-strong)] bg-[var(--bg-panel)] px-4 py-2 font-mono-tech text-xs uppercase tracking-[0.12em] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  <span>Source Repo</span>
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border border-[var(--accent)] bg-[var(--accent)] px-4 py-2 font-mono-tech text-xs uppercase tracking-[0.12em] text-[var(--accent-ink)]"
                  >
                    <span>Live Deploy</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
