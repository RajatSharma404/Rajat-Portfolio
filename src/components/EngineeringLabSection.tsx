import { useMemo, useState } from 'react'
import { Terminal, Sliders, GitBranch } from 'lucide-react'
import { PROFILE, PROJECTS, EXPERIENCES, HONORS } from '@/data/portfolioData'
import { tactileSound } from '@/lib/sound'

type LabMode = 'retrieval' | 'allocator' | 'terminal'
type RetrievalMode = 'vector' | 'fts5' | 'graphrag'

interface QueryScenario {
  id: string
  prompt: string
  modes: Record<
    RetrievalMode,
    {
      label: string
      metric: string
      latency: string
      faithfulness: string
      precision: string
      trace: string[]
      verdict: string
    }
  >
}

const SCENARIOS: QueryScenario[] = [
  {
    id: 'supply-chain',
    prompt: 'How does an operational delay at ASML impact Microsoft?',
    modes: {
      vector: {
        label: 'Flat Cosine Vector RAG',
        metric: '0.697 Ragas',
        latency: '12.0s (CPU)',
        faithfulness: '0.720',
        precision: '0.610',
        trace: [
          'chunk_04: "...ASML ships EUV lithography tools..." (cosine 0.71)',
          'chunk_19: "...Microsoft Azure expands AI capex..." (cosine 0.68)',
          'MISSING HOP: Disjoint paragraphs hide TSMC -> Nvidia intermediary link.',
        ],
        verdict: 'Partial match — misses multi-hop causality across separate documents.',
      },
      fts5: {
        label: 'SQLite FTS5 + Chroma RRF + FlashRank',
        metric: '>0.95 Citation',
        latency: '8.2 ms (50k chunks)',
        faithfulness: '0.910',
        precision: '0.840',
        trace: [
          'FTS5 BM25 (<8.2ms): Exact keyword hit on "ASML" + "Microsoft"',
          'RRF (k=60): Fuses dense all-MiniLM-L6-v2 with Porter-stemmed sparse hits',
          'FlashRank TinyBERT ONNX -> Top-6 chunks verified via CitationVerifier',
        ],
        verdict: 'Fast sub-10ms hybrid grounding with claim-level citation verification.',
      },
      graphrag: {
        label: 'Hybrid GraphRAG (1-2 Hop Cypher)',
        metric: '0.931 Ragas',
        latency: 'Sub-graph Verified',
        faithfulness: '1.000 (tc-01)',
        precision: '0.950 (tc-01)',
        trace: [
          'MATCH (ASML)-[:SUPPLIES]->(TSMC)-[:SUPPLIES]->(Nvidia)-[:PARTNERS_WITH]->(Microsoft)',
          'Provenance: :MENTIONED_IN -> verified SHA-256 source chunks',
          'Louvain Cluster #2 summary injected for supply-chain bottleneck context',
        ],
        verdict: 'Unbroken multi-hop causal chain with 1.000 tc-01 faithfulness.',
      },
    },
  },
  {
    id: 'fts-scaling',
    prompt: 'What happens to keyword retrieval latency at 50,000 chunks?',
    modes: {
      vector: {
        label: 'In-Memory Python BM25 Scan',
        metric: 'O(N) Full Scan',
        latency: '3,827.6 ms',
        faithfulness: '0.780',
        precision: '0.640',
        trace: [
          'Deserializes 50,000 raw chunk strings into Python memory',
          'Tokenizes corpus per query causing event-loop stalls (>50ms)',
          'Not viable under concurrent FastAPI SSE traffic',
        ],
        verdict: 'Severe tail-latency bottleneck at 50k scale.',
      },
      fts5: {
        label: 'SQLite FTS5 Virtual Table (WAL)',
        metric: '466× Speedup',
        latency: '8.2 ms',
        faithfulness: '0.950',
        precision: '0.900',
        trace: [
          'Query hits chunks_fts virtual table (unicode61 + Porter stemmer)',
          '5.84 ms p95 event-loop heartbeat under concurrent load',
          '512-entry O(1) LRU query embedding cache skips duplicate encoding',
        ],
        verdict: 'Production latency budget held at 8.2 ms across 50,000 chunks.',
      },
      graphrag: {
        label: 'Neo4j Fulltext + Vector Index',
        metric: 'Hybrid Graph',
        latency: 'Indexed Lookup',
        faithfulness: '0.925',
        precision: '0.920',
        trace: [
          'entity_name_desc_idx anchors normalized acronyms (ASML, TSMC, IBM)',
          'chunk_vector_idx retrieves nearest semantic provenance anchors',
          'ThreadPool Map-Reduce handles dataset-wide thematic aggregation',
        ],
        verdict: 'Combines indexed entity anchoring with topological graph traversal.',
      },
    },
  },
]

const TERMINAL_HELP = `Available commands:
  whoami            Show engineer identity & target roles
  projects          List flagship Full-Stack & AI builds
  evals             Print verified product & RAG benchmarks
  experience        Show Pradite, Infosys & Sparqor timeline
  honors            DSA, Hackathon & Open-Source traction
  contact           Print email, GitHub, LinkedIn & phone
  clear             Clear terminal output`

export function EngineeringLabSection() {
  const [labMode, setLabMode] = useState<LabMode>('retrieval')

  // Retrieval workbench state
  const [scenarioIdx, setScenarioIdx] = useState(0)
  const [retrievalMode, setRetrievalMode] = useState<RetrievalMode>('graphrag')

  // AIPDS deterministic scorer state
  const [cosineSim, setCosineSim] = useState(0.94)
  const [catMatch, setCatMatch] = useState(true)
  const [qtyNeeded, setQtyNeeded] = useState(20)
  const [qtyDonated, setQtyDonated] = useState(12)
  const [distanceKm, setDistanceKm] = useState(4.2)
  const [priorityScore, setPriorityScore] = useState(100)
  const [daysLeft, setDaysLeft] = useState(5)

  // Terminal state
  const [termInput, setTermInput] = useState('')
  const [termLogs, setTermLogs] = useState<string[]>([
    'RAJAT-OS // ENGINEERING DIAGNOSTIC SHELL',
    'Type "help" or click a quick command below.',
  ])

  const activeScenario = SCENARIOS[scenarioIdx]
  const activeTrace = activeScenario.modes[retrievalMode]

  // Exact Infosys AIPDS 4-factor deterministic formula
  const matcher = useMemo(() => {
    const sItem = 0.7 * (((cosineSim + 1) / 2) * 100) + (catMatch ? 30 : 0)
    const sQty =
      qtyDonated <= qtyNeeded ? 100 : 100 * Math.pow(qtyNeeded / Math.max(1, qtyDonated), 0.6)
    const sGeo = distanceKm <= 25 ? 100 * Math.exp(-distanceKm / 12.0) : 0
    const expiryBoost = daysLeft <= 7 ? 15 * (1 - daysLeft / 8) : 0
    const sPrio = Math.min(100, priorityScore + expiryBoost)

    const finalScore = 0.4 * sItem + 0.2 * sQty + 0.25 * sGeo + 0.15 * sPrio
    const eligible = distanceKm <= 25 && finalScore >= 35

    return {
      sItem: sItem.toFixed(1),
      sQty: sQty.toFixed(1),
      sGeo: sGeo.toFixed(1),
      sPrio: sPrio.toFixed(1),
      finalScore: finalScore.toFixed(2),
      eligible,
      disqualifyReason:
        distanceKm > 25
          ? 'Distance > 25.0 km hard radius cutoff'
          : finalScore < 35
            ? 'Composite score below 35.0 floor'
            : 'OFFERED -> Top Candidate Queue',
    }
  }, [cosineSim, catMatch, qtyNeeded, qtyDonated, distanceKm, priorityScore, daysLeft])

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase()
    if (!cmd) return
    tactileSound.playTick(880)

    if (cmd === 'clear') {
      setTermLogs(['Terminal cleared. Type "help" to list commands.'])
      return
    }

    let output = ''
    if (cmd === 'help') {
      output = TERMINAL_HELP
    } else if (cmd === 'whoami') {
      output = `${PROFILE.name} — ${PROFILE.roleHeadline}\nLocation: ${PROFILE.location}\nEducation: ${PROFILE.education.institution} (${PROFILE.education.period}) · CGPA ${PROFILE.education.cgpa}\nStatus: ${PROFILE.availability}`
    } else if (cmd === 'projects --py' || cmd === 'projects') {
      const list = cmd === 'projects --py' ? PROJECTS.filter((p) => p.tags.includes('python-ai')) : PROJECTS
      output = list
        .map((p) => `[${p.index}] ${p.title.padEnd(28)} -> ${p.heroMetric} (${p.stack.slice(0, 3).join(', ')})`)
        .join('\n')
    } else if (cmd === 'evals') {
      output = [
        'DSA Tracker Pro   : 17+ GitHub Stars · <80ms PostgreSQL Telemetry · 95% 60d Retention',
        'Hybrid GraphRAG   : 0.931 Ragas Composite (vs 0.697 baseline) · 8/8 Pytest',
        'NotebookLM-lite   : 8.2 ms @ 50k chunks (FTS5) · >0.95 Citation · 94/94 Tests',
        'Infosys AIPDS     : 548,246 evals/sec (18.24 ms / 10k pairs) · 12-State FSM',
      ].join('\n')
    } else if (cmd === 'experience') {
      output = EXPERIENCES.map((e) => `${e.period.padEnd(20)} | ${e.company} — ${e.role}`).join('\n')
    } else if (cmd === 'honors') {
      output = HONORS.map((h) => `${h.code}: ${h.title} — ${h.detail}`).join('\n')
    } else if (cmd === 'contact') {
      output = `Email:    ${PROFILE.email}\nPhone:    ${PROFILE.phone}\nGitHub:   ${PROFILE.github}\nLinkedIn: ${PROFILE.linkedin}`
    } else {
      output = `Unknown command "${cmd}". Type "help" for valid commands.`
    }

    setTermLogs((prev) => [...prev, `$ ${raw}`, output])
  }

  return (
    <section id="lab" className="border-b border-[var(--rule)] bg-[var(--bg-elevated)] py-20 md:py-28">
      <div className="editorial-container">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
              03 // INTERACTIVE ENGINEERING LAB
            </div>
            <h2 className="mt-2 font-display text-[clamp(1.9rem,1.2rem+2.8vw,3.5rem)] font-extrabold uppercase leading-[0.96] tracking-[-0.035em] text-[var(--ink)]">
              Test the{' '}
              <em className="font-serif-editorial font-normal lowercase italic text-[var(--ink-muted)]">
                mechanics
              </em>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'retrieval', label: 'RAG & FTS5 WORKBENCH', Icon: GitBranch },
                { id: 'allocator', label: 'AIPDS SCORING ENGINE', Icon: Sliders },
                { id: 'terminal', label: 'SYSTEM CLI', Icon: Terminal },
              ] as const
            ).map(({ id, label, Icon }) => {
              const active = labMode === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    tactileSound.playClick()
                    setLabMode(id)
                  }}
                  className={`inline-flex items-center gap-2 border px-3.5 py-2 font-mono-tech text-[11px] tracking-[0.12em] transition-colors ${
                    active
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]'
                      : 'border-[var(--rule-strong)] bg-[var(--bg-panel)] text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Mode 1: Retrieval Workbench */}
        {labMode === 'retrieval' && (
          <div className="grid grid-cols-12 gap-6 border border-[var(--rule-strong)] bg-[var(--bg-panel)] p-5 md:p-8">
            <div className="col-span-12 space-y-5 lg:col-span-5">
              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  1. SELECT BENCHMARK QUERY
                </div>
                <div className="mt-2.5 space-y-2">
                  {SCENARIOS.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        tactileSound.playTick()
                        setScenarioIdx(idx)
                      }}
                      className={`w-full border p-3 text-left font-mono-tech text-xs transition-colors ${
                        scenarioIdx === idx
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--ink)]'
                          : 'border-[var(--rule)] bg-[var(--bg-elevated)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      “{s.prompt}”
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  2. SWITCH RETRIEVAL ENGINE
                </div>
                <div className="mt-2.5 flex flex-col gap-2">
                  {(['vector', 'fts5', 'graphrag'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => {
                        tactileSound.playTick()
                        setRetrievalMode(m)
                      }}
                      className={`flex items-center justify-between border px-3.5 py-2.5 font-mono-tech text-xs transition-colors ${
                        retrievalMode === m
                          ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]'
                          : 'border-[var(--rule)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--rule-strong)]'
                      }`}
                    >
                      <span>{activeScenario.modes[m].label}</span>
                      <span className="text-[11px] opacity-80">{activeScenario.modes[m].metric}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="col-span-12 flex flex-col justify-between border border-[var(--rule)] bg-[var(--bg-elevated)] p-5 lg:col-span-7">
              <div>
                <div className="grid grid-cols-3 gap-px border border-[var(--rule)] bg-[var(--rule)]">
                  <div className="bg-[var(--bg-panel)] p-3">
                    <div className="font-mono-tech text-[10px] uppercase text-[var(--ink-muted)]">
                      LATENCY
                    </div>
                    <div className="mt-1 font-mono-tech text-base font-medium text-[var(--accent)]">
                      {activeTrace.latency}
                    </div>
                  </div>
                  <div className="bg-[var(--bg-panel)] p-3">
                    <div className="font-mono-tech text-[10px] uppercase text-[var(--ink-muted)]">
                      FAITHFULNESS
                    </div>
                    <div className="mt-1 font-mono-tech text-base font-medium text-[var(--ink)]">
                      {activeTrace.faithfulness}
                    </div>
                  </div>
                  <div className="bg-[var(--bg-panel)] p-3">
                    <div className="font-mono-tech text-[10px] uppercase text-[var(--ink-muted)]">
                      PRECISION
                    </div>
                    <div className="mt-1 font-mono-tech text-base font-medium text-[var(--ink)]">
                      {activeTrace.precision}
                    </div>
                  </div>
                </div>

                <div className="mt-5 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  EXECUTION TRACE &amp; GROUNDED EVIDENCE
                </div>
                <ul className="mt-3 space-y-2">
                  {activeTrace.trace.map((line) => (
                    <li
                      key={line}
                      className="border-l-2 border-[var(--accent)] bg-[var(--bg-panel)] px-3.5 py-2.5 font-mono-tech text-xs text-[var(--ink-secondary)]"
                    >
                      {line}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border-t border-[var(--rule)] pt-4 font-mono-tech text-xs text-[var(--ok)]">
                VERDICT // {activeTrace.verdict}
              </div>
            </div>
          </div>
        )}

        {/* Mode 2: Infosys AIPDS Live Scoring Simulator */}
        {labMode === 'allocator' && (
          <div className="grid grid-cols-12 gap-6 border border-[var(--rule-strong)] bg-[var(--bg-panel)] p-5 md:p-8">
            <div className="col-span-12 space-y-4 lg:col-span-6">
              <div className="font-mono-tech text-xs text-[var(--ink-muted)]">
                Live reproduction of my Infosys AIPDS TypeScript 4-factor matcher (
                <code className="text-[var(--accent)]">S = 0.40·item + 0.20·qty + 0.25·geo + 0.15·prio</code>):
              </div>

              <label className="block space-y-1">
                <div className="flex justify-between font-mono-tech text-xs">
                  <span>384-dim Cosine Similarity</span>
                  <span className="text-[var(--accent)]">{cosineSim.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={0.1}
                  max={1.0}
                  step={0.02}
                  value={cosineSim}
                  onChange={(e) => setCosineSim(Number(e.target.value))}
                  className="w-full accent-[var(--accent)]"
                />
              </label>

              <label className="block space-y-1">
                <div className="flex justify-between font-mono-tech text-xs">
                  <span>Haversine Distance (Hard cutoff @ 25 km)</span>
                  <span className="text-[var(--accent)]">{distanceKm.toFixed(1)} km</span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={30}
                  step={0.5}
                  value={distanceKm}
                  onChange={(e) => setDistanceKm(Number(e.target.value))}
                  className="w-full accent-[var(--accent)]"
                />
              </label>

              <div className="grid grid-cols-2 gap-4">
                <label className="block space-y-1">
                  <div className="flex justify-between font-mono-tech text-xs">
                    <span>Donated Qty</span>
                    <span>{qtyDonated}</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={60}
                    value={qtyDonated}
                    onChange={(e) => setQtyDonated(Number(e.target.value))}
                    className="w-full accent-[var(--accent)]"
                  />
                </label>

                <label className="block space-y-1">
                  <div className="flex justify-between font-mono-tech text-xs">
                    <span>NGO Demand Qty</span>
                    <span>{qtyNeeded}</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={60}
                    value={qtyNeeded}
                    onChange={(e) => setQtyNeeded(Number(e.target.value))}
                    className="w-full accent-[var(--accent)]"
                  />
                </label>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <label className="block space-y-1">
                  <div className="flex justify-between font-mono-tech text-xs">
                    <span>Days Until Expiry</span>
                    <span>{daysLeft}d</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={14}
                    value={daysLeft}
                    onChange={(e) => setDaysLeft(Number(e.target.value))}
                    className="w-full accent-[var(--accent)]"
                  />
                </label>

                <div className="space-y-1">
                  <div className="font-mono-tech text-xs">Priority &amp; Category</div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setPriorityScore((p) => (p === 100 ? 50 : 100))}
                      className="flex-1 border border-[var(--rule-strong)] bg-[var(--bg-elevated)] px-2 py-1.5 font-mono-tech text-[11px]"
                    >
                      {priorityScore === 100 ? 'URGENT (100)' : 'MED (50)'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setCatMatch((c) => !c)}
                      className={`flex-1 border px-2 py-1.5 font-mono-tech text-[11px] ${
                        catMatch
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                          : 'border-[var(--rule)] text-[var(--ink-muted)]'
                      }`}
                    >
                      {catMatch ? 'CAT MATCH' : 'MISMATCH'}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-span-12 flex flex-col justify-between border border-[var(--rule)] bg-[var(--bg-elevated)] p-5 lg:col-span-6">
              <div>
                <div className="flex items-baseline justify-between border-b border-[var(--rule)] pb-4">
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                      FINAL COMPOSITE SCORE
                    </div>
                    <div className="mt-1 font-display text-5xl font-extrabold text-[var(--ink)] tabular-nums">
                      {matcher.finalScore}
                    </div>
                  </div>
                  <span
                    className={`border px-3 py-1 font-mono-tech text-xs uppercase tracking-[0.14em] ${
                      matcher.eligible
                        ? 'border-[var(--ok)] bg-[var(--ok-soft)] text-[var(--ok)]'
                        : 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                    }`}
                  >
                    {matcher.eligible ? 'ELIGIBLE' : 'DISQUALIFIED'}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 font-mono-tech text-xs">
                  <div className="border border-[var(--rule)] bg-[var(--bg-panel)] p-3">
                    <span className="text-[var(--ink-muted)]">S_item (40%)</span>
                    <div className="mt-1 text-base text-[var(--ink)]">{matcher.sItem}</div>
                  </div>
                  <div className="border border-[var(--rule)] bg-[var(--bg-panel)] p-3">
                    <span className="text-[var(--ink-muted)]">S_geo (25%)</span>
                    <div className="mt-1 text-base text-[var(--ink)]">{matcher.sGeo}</div>
                  </div>
                  <div className="border border-[var(--rule)] bg-[var(--bg-panel)] p-3">
                    <span className="text-[var(--ink-muted)]">S_qty (20%)</span>
                    <div className="mt-1 text-base text-[var(--ink)]">{matcher.sQty}</div>
                  </div>
                  <div className="border border-[var(--rule)] bg-[var(--bg-panel)] p-3">
                    <span className="text-[var(--ink-muted)]">S_prio (15%)</span>
                    <div className="mt-1 text-base text-[var(--ink)]">{matcher.sPrio}</div>
                  </div>
                </div>
              </div>

              <pre className="mt-4 overflow-x-auto border border-[var(--rule)] bg-[var(--bg)] p-3 font-mono-tech text-[11px] text-[var(--ink-secondary)]">
                {`{ "status": "${matcher.eligible ? 'OFFERED' : 'REJECTED'}", "reason": "${matcher.disqualifyReason}" }`}
              </pre>
            </div>
          </div>
        )}

        {/* Mode 3: Interactive CLI */}
        {labMode === 'terminal' && (
          <div className="border border-[var(--rule-strong)] bg-[#0b0b0a] text-[#F2EFE9]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 font-mono-tech text-[11px] text-[#938E83]">
              <span>rajat@systems:~/portfolio-2</span>
              <div className="flex flex-wrap gap-1.5">
                {['whoami', 'projects', 'evals', 'experience', 'contact', 'clear'].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => runCommand(c)}
                    className="border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] text-[#F2EFE9] hover:border-[#E84B27] hover:text-[#E84B27]"
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div
              data-lenis-prevent
              className="max-h-72 overflow-y-auto overscroll-contain p-4 font-mono-tech text-xs leading-relaxed"
            >
              {termLogs.map((entry, idx) => (
                <pre
                  key={`${idx}-${entry.slice(0, 12)}`}
                  className={`whitespace-pre-wrap ${
                    entry.startsWith('$ ') ? 'mt-2 text-[#E84B27]' : 'text-[#CBC6BC]'
                  }`}
                >
                  {entry}
                </pre>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault()
                runCommand(termInput)
                setTermInput('')
              }}
              className="flex items-center gap-2 border-t border-white/10 px-4 py-3 font-mono-tech text-xs"
            >
              <span className="text-[#E84B27]">$</span>
              <input
                type="text"
                value={termInput}
                onChange={(e) => setTermInput(e.target.value)}
                placeholder="Type a command (help, evals, projects --py)..."
                aria-label="Terminal command input"
                className="w-full bg-transparent text-[#F2EFE9] placeholder-[#625E56] focus:outline-none"
              />
            </form>
          </div>
        )}
      </div>
    </section>
  )
}
