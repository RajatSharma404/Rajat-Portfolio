import { ArrowUpRight } from 'lucide-react'
import { EXPERIENCES, HONORS, PROFILE, SKILL_GROUPS } from '@/data/portfolioData'

export function StackAndExperienceSection() {
  return (
    <section id="experience" className="border-b border-[var(--rule)] bg-[var(--bg)] py-20 md:py-28">
      <div className="editorial-container space-y-24">
        {/* Stack Capability Matrix */}
        <div id="stack">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
                04 // CAPABILITY MATRIX
              </div>
              <h2 className="mt-2 font-display text-[clamp(1.9rem,1.2rem+2.8vw,3.5rem)] font-extrabold uppercase leading-[0.96] tracking-[-0.035em] text-[var(--ink)]">
                Verified{' '}
                <em className="font-serif-editorial font-normal lowercase italic text-[var(--ink-muted)]">
                  engineering stack
                </em>
              </h2>
            </div>
            <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
              Depth calibrated strictly by shipped projects
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.id}
                className="flex flex-col justify-between border border-[var(--rule-strong)] bg-[var(--bg-panel)] p-6"
              >
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--accent)]">
                    {group.code}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-[var(--ink)]">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)]">
                    {group.note}
                  </p>

                  <ul className="mt-5 divide-y divide-[var(--rule)] border-t border-[var(--rule)]">
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-center justify-between gap-2 py-2.5 text-xs"
                      >
                        <span className="font-medium text-[var(--ink-secondary)]">{item.name}</span>
                        <span
                          className={`shrink-0 px-2 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider ${
                            item.depth === 'Production'
                              ? 'border border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                              : item.depth === 'Applied'
                                ? 'border border-[var(--ok)] bg-[var(--ok-soft)] text-[var(--ok)]'
                                : 'border border-[var(--rule)] text-[var(--ink-muted)]'
                          }`}
                        >
                          {item.depth}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Experience & Education Ledger */}
        <div>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
                05 // EXPERIENCE &amp; ACADEMIC RECORD
              </div>
              <h2 className="mt-2 font-display text-[clamp(1.9rem,1.2rem+2.8vw,3.5rem)] font-extrabold uppercase leading-[0.96] tracking-[-0.035em] text-[var(--ink)]">
                Shipped{' '}
                <em className="font-serif-editorial font-normal lowercase italic text-[var(--ink-muted)]">
                  history
                </em>
              </h2>
            </div>
          </div>

          <div className="divide-y divide-[var(--rule-strong)] border-y border-[var(--rule-strong)]">
            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="grid grid-cols-12 gap-6 py-8">
                <div className="col-span-12 md:col-span-4">
                  <div className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
                    {exp.period}
                  </div>
                  <div className="mt-1.5 flex items-center gap-2">
                    <h3 className="font-display text-2xl font-bold text-[var(--ink)]">
                      {exp.company}
                    </h3>
                    {exp.url && (
                      <a
                        href={exp.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Visit ${exp.company}`}
                        className="text-[var(--ink-muted)] hover:text-[var(--accent)]"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                  <div className="mt-1 font-mono-tech text-xs text-[var(--ink-secondary)]">
                    {exp.role}
                  </div>
                  <div className="mt-1 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                    {exp.location}
                  </div>
                </div>

                <div className="col-span-12 space-y-4 md:col-span-8">
                  <p className="text-sm leading-relaxed text-[var(--ink)] md:text-base">
                    {exp.summary}
                  </p>
                  <ul className="space-y-2">
                    {exp.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex gap-3 text-sm leading-relaxed text-[var(--ink-secondary)]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[var(--accent)]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[var(--rule)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--ink-muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Education & Honors Strip */}
          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="border border-[var(--rule-strong)] bg-[var(--bg-panel)] p-6 lg:col-span-5">
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--accent)]">
                EDUCATION
              </div>
              <h3 className="mt-2 font-display text-xl font-bold text-[var(--ink)]">
                {PROFILE.education.institution}
              </h3>
              <p className="mt-1 text-sm text-[var(--ink-secondary)]">{PROFILE.education.degree}</p>
              <div className="mt-3 flex flex-wrap gap-4 font-mono-tech text-xs text-[var(--ink-muted)]">
                <span>{PROFILE.education.period}</span>
                <span className="text-[var(--ink)]">CGPA: {PROFILE.education.cgpa}</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {PROFILE.education.coursework.map((c) => (
                  <span
                    key={c}
                    className="border border-[var(--rule)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--ink-muted)]"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
              {HONORS.map((h) => (
                <div
                  key={h.code}
                  className="flex flex-col justify-between border border-[var(--rule)] bg-[var(--bg-elevated)] p-5"
                >
                  <div>
                    <div className="font-mono-tech text-[11px] text-[var(--accent)]">{h.code}</div>
                    <h4 className="mt-2 font-display text-base font-bold text-[var(--ink)]">
                      {h.title}
                    </h4>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[var(--ink-muted)]">{h.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
