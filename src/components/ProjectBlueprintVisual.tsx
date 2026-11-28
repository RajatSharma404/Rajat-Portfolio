import type { ProjectCaseStudy } from '@/data/portfolioData'

interface ProjectBlueprintVisualProps {
  kind: ProjectCaseStudy['visualKind']
  compact?: boolean
}

export function ProjectBlueprintVisual({ kind, compact = false }: ProjectBlueprintVisualProps) {
  const heightClass = compact ? 'h-32' : 'h-52 md:h-60'

  switch (kind) {
    case 'graphrag':
      return (
        <div
          className={`relative w-full overflow-hidden border border-[var(--rule)] bg-[var(--bg-elevated)] ${heightClass}`}
        >
          <svg viewBox="0 0 420 210" className="h-full w-full" aria-hidden="true">
            <defs>
              <pattern id="grid-gr" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="var(--rule)" strokeWidth="0.6" />
              </pattern>
            </defs>
            <rect width="420" height="210" fill="url(#grid-gr)" />
            {/* Louvain Cluster Boundaries */}
            <circle
              cx="118"
              cy="102"
              r="62"
              fill="none"
              stroke="var(--rule-strong)"
              strokeDasharray="4 4"
            />
            <circle
              cx="294"
              cy="106"
              r="68"
              fill="none"
              stroke="var(--accent)"
              strokeOpacity="0.45"
              strokeDasharray="3 3"
            />
            {/* Multi-hop Path */}
            <path
              d="M 76 112 L 146 74 L 244 128 L 336 78"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2"
            />
            <line x1="146" y1="74" x2="128" y2="146" stroke="var(--ink-muted)" strokeWidth="1" />
            <line x1="244" y1="128" x2="318" y2="144" stroke="var(--ink-muted)" strokeWidth="1" />
            {/* Nodes */}
            {[
              { x: 76, y: 112, label: 'ASML', hot: true },
              { x: 146, y: 74, label: 'TSMC', hot: true },
              { x: 244, y: 128, label: 'NVIDIA', hot: true },
              { x: 336, y: 78, label: 'MSFT', hot: true },
              { x: 128, y: 146, label: 'EUV', hot: false },
              { x: 318, y: 144, label: 'SK HYNIX', hot: false },
            ].map((node) => (
              <g key={node.label}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.hot ? 8 : 6}
                  fill={node.hot ? 'var(--accent)' : 'var(--bg-panel)'}
                  stroke="var(--ink)"
                  strokeWidth="1.2"
                />
                <text
                  x={node.x}
                  y={node.y - 13}
                  textAnchor="middle"
                  fill="var(--ink)"
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.label}
                </text>
              </g>
            ))}
            <text
              x="16"
              y="22"
              fill="var(--ink-muted)"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
            >
              CYPHER 2-HOP TRAVERSAL // LOUVAIN MODULARITY Q
            </text>
            <text
              x="16"
              y="194"
              fill="var(--accent)"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
            >
              RAGAS COMPOSITE 0.931 (BASELINE 0.697)
            </text>
          </svg>
        </div>
      )

    case 'notebooklm':
      return (
        <div
          className={`relative w-full overflow-hidden border border-[var(--rule)] bg-[var(--bg-elevated)] ${heightClass}`}
        >
          <svg viewBox="0 0 420 210" className="h-full w-full" aria-hidden="true">
            <rect width="420" height="210" fill="none" />
            {[
              { x: 18, y: 46, w: 94, title: 'SQLite FTS5', sub: '8.2ms @ 50k' },
              { x: 18, y: 112, w: 94, title: 'Chroma 384d', sub: 'Dense + LRU' },
              { x: 152, y: 79, w: 86, title: 'RRF (k=60)', sub: 'Hybrid Fusion' },
              { x: 274, y: 79, w: 126, title: 'FlashRank + Verify', sub: '>0.95 Grounded' },
            ].map((box, idx) => (
              <g key={box.title}>
                <rect
                  x={box.x}
                  y={box.y}
                  width={box.w}
                  height="46"
                  fill="var(--bg-panel)"
                  stroke={idx === 3 ? 'var(--accent)' : 'var(--rule-strong)'}
                  strokeWidth="1.2"
                />
                <text
                  x={box.x + 10}
                  y={box.y + 19}
                  fill="var(--ink)"
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {box.title}
                </text>
                <text
                  x={box.x + 10}
                  y={box.y + 34}
                  fill={idx === 0 || idx === 3 ? 'var(--accent)' : 'var(--ink-muted)'}
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {box.sub}
                </text>
              </g>
            ))}
            <path
              d="M 112 69 L 152 96 M 112 135 L 152 106 M 238 102 L 274 102"
              stroke="var(--ink-muted)"
              strokeWidth="1.2"
            />
            {/* Waveform strip at bottom */}
            {Array.from({ length: 34 }).map((_, i) => {
              const h = 8 + ((i * 19) % 20)
              return (
                <rect
                  key={i}
                  x={18 + i * 11}
                  y={186 - h}
                  width="4"
                  height={h}
                  fill={i < 18 ? 'var(--accent)' : 'var(--rule-strong)'}
                />
              )
            })}
            <text
              x="18"
              y="24"
              fill="var(--ink-muted)"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
            >
              466x FTS5 SPEEDUP // HTTP 206 AUDIO RANGE STREAM
            </text>
          </svg>
        </div>
      )

    case 'aipds':
      return (
        <div
          className={`relative w-full overflow-hidden border border-[var(--rule)] bg-[var(--bg-elevated)] ${heightClass}`}
        >
          <svg viewBox="0 0 420 210" className="h-full w-full" aria-hidden="true">
            <text
              x="18"
              y="24"
              fill="var(--ink-muted)"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
            >
              DETERMINISTIC 4-FACTOR MATCHER · 548,246 EVALS / SEC
            </text>
            {[
              { label: '0.40 SEMANTIC (MiniLM 384d)', pct: 92, y: 52 },
              { label: '0.25 HAVERSINE (<=25km)', pct: 78, y: 84 },
              { label: '0.20 QUANTITY RATIO', pct: 100, y: 116 },
              { label: '0.15 EXPIRY URGENCY', pct: 86, y: 148 },
            ].map((row) => (
              <g key={row.label}>
                <text
                  x="18"
                  y={row.y}
                  fill="var(--ink)"
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {row.label}
                </text>
                <rect
                  x="220"
                  y={row.y - 9}
                  width="178"
                  height="10"
                  fill="var(--bg-panel)"
                  stroke="var(--rule)"
                />
                <rect
                  x="220"
                  y={row.y - 9}
                  width={Math.round((178 * row.pct) / 100)}
                  height="10"
                  fill="var(--accent)"
                />
              </g>
            ))}
            <text
              x="18"
              y="188"
              fill="var(--ok)"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
            >
              YOLOv8 + 12-STATE FSM + SHA-256 OTP / HMAC QR
            </text>
          </svg>
        </div>
      )

    case 'ghostai':
      return (
        <div
          className={`relative w-full overflow-hidden border border-[var(--rule)] bg-[var(--bg-elevated)] ${heightClass}`}
        >
          <svg viewBox="0 0 420 210" className="h-full w-full" aria-hidden="true">
            <rect
              x="16"
              y="38"
              width="388"
              height="140"
              fill="none"
              stroke="var(--rule-strong)"
              strokeDasharray="5 4"
            />
            <text
              x="24"
              y="54"
              fill="var(--ink-muted)"
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
            >
              VPC 10.0.0.0/16 · MULTIPLAYER LIVEBLOCKS DAG
            </text>
            {[
              { x: 34, y: 86, name: 'EDGE CDN' },
              { x: 142, y: 66, name: 'API GATEWAY' },
              { x: 142, y: 122, name: 'GEMINI WORKER' },
              { x: 266, y: 94, name: 'POSTGRES + S3' },
            ].map((b, i) => (
              <g key={b.name}>
                <rect
                  x={b.x}
                  y={b.y}
                  width="96"
                  height="34"
                  fill="var(--bg-panel)"
                  stroke={i === 2 ? 'var(--accent)' : 'var(--rule-strong)'}
                />
                <text
                  x={b.x + 48}
                  y={b.y + 20}
                  textAnchor="middle"
                  fill="var(--ink)"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {b.name}
                </text>
              </g>
            ))}
            <path
              d="M 130 103 L 142 83 M 130 103 L 142 139 M 238 83 L 266 108 M 238 139 L 266 114"
              stroke="var(--accent)"
              strokeWidth="1.4"
            />
            <text
              x="16"
              y="22"
              fill="var(--ink-muted)"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
            >
              SUB-3S DAG · TERRAFORM + K8S + STRIDE AUDIT
            </text>
          </svg>
        </div>
      )

    case 'agentic':
      return (
        <div
          className={`relative w-full overflow-hidden border border-[var(--rule)] bg-[var(--bg-elevated)] ${heightClass}`}
        >
          <svg viewBox="0 0 420 210" className="h-full w-full" aria-hidden="true">
            <text
              x="16"
              y="24"
              fill="var(--ink-muted)"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
            >
              OLLAMA QWEN2.5-CODER // LOCAL REACT LOOP
            </text>
            {[
              { x: 24, y: 66, t: 'THOUGHT', s: 'Plan step' },
              { x: 158, y: 66, t: 'TOOL_MAP', s: 'run_code / fs' },
              { x: 292, y: 66, t: 'OBSERVE', s: 'SQLite state' },
            ].map((b, i) => (
              <g key={b.t}>
                <rect
                  x={b.x}
                  y={b.y}
                  width="104"
                  height="52"
                  fill="var(--bg-panel)"
                  stroke={i === 1 ? 'var(--accent)' : 'var(--rule-strong)'}
                />
                <text
                  x={b.x + 12}
                  y={b.y + 22}
                  fill="var(--ink)"
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {b.t}
                </text>
                <text
                  x={b.x + 12}
                  y={b.y + 38}
                  fill={i === 1 ? 'var(--accent)' : 'var(--ink-muted)'}
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {b.s}
                </text>
              </g>
            ))}
            <path
              d="M 128 92 L 158 92 M 262 92 L 292 92 M 344 118 L 344 152 L 76 152 L 76 118"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="1.4"
            />
            <text
              x="16"
              y="188"
              fill="var(--ok)"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
            >
              0 API KEYS · FASTAPI + OFFLINE SANDBOX TOOLS
            </text>
          </svg>
        </div>
      )

    case 'dsatracker':
      return (
        <div
          className={`relative w-full overflow-hidden border border-[var(--rule)] bg-[var(--bg-elevated)] ${heightClass}`}
        >
          <svg viewBox="0 0 420 210" className="h-full w-full" aria-hidden="true">
            <text
              x="16"
              y="24"
              fill="var(--ink-muted)"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
            >
              SM-2 / FSRS RECALL MODEL · 460+ PROBLEMS
            </text>
            <path
              d="M 24 156 C 84 48, 128 118, 178 72 C 218 40, 260 100, 314 58 C 344 42, 376 62, 396 44"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.2"
            />
            <path
              d="M 24 156 L 396 156 M 24 52 L 396 52"
              stroke="var(--rule)"
              strokeDasharray="4 4"
            />
            {[86, 178, 314].map((x) => (
              <circle key={x} cx={x} cy={x === 178 ? 72 : x === 314 ? 58 : 90} r="4" fill="var(--ink)" />
            ))}
            <text
              x="16"
              y="188"
              fill="var(--ink)"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
            >
              95% 60-DAY RETENTION · MANIFEST V3 SYNC · &lt;80MS DB
            </text>
          </svg>
        </div>
      )

    case 'outpost':
      return (
        <div
          className={`relative w-full overflow-hidden border border-[var(--rule)] bg-[var(--bg-elevated)] ${heightClass}`}
        >
          <svg viewBox="0 0 420 210" className="h-full w-full" aria-hidden="true">
            <text
              x="16"
              y="24"
              fill="var(--ink-muted)"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
            >
              MONTE CARLO 200-SEED BALANCE · 40,000 KG CAP
            </text>
            <rect x="20" y="54" width="176" height="106" fill="var(--bg-panel)" stroke="var(--rule-strong)" />
            <circle cx="108" cy="107" r="36" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
            <line x1="72" y1="107" x2="144" y2="107" stroke="var(--rule-strong)" />
            <line x1="108" y1="71" x2="108" y2="143" stroke="var(--rule-strong)" />
            <text x="214" y="74" fill="var(--ink)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              WIN BAND: 57% (TARGET 55-75%)
            </text>
            <text x="214" y="102" fill="var(--ok)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              VITEST: 34 / 34 DETERMINISTIC
            </text>
            <text x="214" y="130" fill="var(--accent)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              CRISIS SEEDS: 15 SCENARIOS
            </text>
            <text x="214" y="156" fill="var(--ink-muted)" fontSize="9" fontFamily="JetBrains Mono, monospace">
              0 EXTERNAL MEDIA · PURE SVG
            </text>
          </svg>
        </div>
      )

    case 'chesseval':
      return (
        <div
          className={`relative w-full overflow-hidden border border-[var(--rule)] bg-[var(--bg-elevated)] ${heightClass}`}
        >
          <svg viewBox="0 0 420 210" className="h-full w-full" aria-hidden="true">
            <text
              x="16"
              y="24"
              fill="var(--ink-muted)"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
            >
              STOCKFISH 17 WASM · WEB WORKER THREAD
            </text>
            <rect x="24" y="48" width="22" height="120" fill="var(--bg-panel)" stroke="var(--rule-strong)" />
            <rect x="24" y="88" width="22" height="80" fill="var(--ink)" />
            <text x="64" y="68" fill="var(--accent)" fontSize="14" fontFamily="JetBrains Mono, monospace">
              +1.84 · DEPTH 24 PLY
            </text>
            <text x="64" y="96" fill="var(--ink)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              PV: 1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4
            </text>
            <path
              d="M 64 150 L 120 132 L 178 140 L 236 118 L 298 122 L 386 92"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2"
            />
            <text x="64" y="186" fill="var(--ink-muted)" fontSize="9" fontFamily="JetBrains Mono, monospace">
              CLIENT-SIDE SIMD · ZERO BACKEND LATENCY
            </text>
          </svg>
        </div>
      )
  }
}
