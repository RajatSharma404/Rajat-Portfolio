export type ProjectFilter = 'all' | 'fullstack' | 'python-ai' | 'systems'

export interface PipelineNode {
  id: string
  stage: string
  tech: string
  detail: string
  metric?: string
}

export interface BenchmarkBar {
  label: string
  ours: number
  baseline: number
  unit: string
  oursLabel: string
  baselineLabel: string
  higherIsBetter: boolean
}

export interface ProjectCaseStudy {
  id: string
  index: string
  title: string
  subtitle: string
  year: string
  role: string
  category: Exclude<ProjectFilter, 'all'>
  tags: Exclude<ProjectFilter, 'all'>[]
  featured: boolean
  visualKind:
    | 'dsatracker'
    | 'ghostai'
    | 'graphrag'
    | 'notebooklm'
    | 'aipds'
    | 'agentic'
    | 'outpost'
    | 'chesseval'
  heroMetric: string
  heroMetricLabel: string
  summary: string
  problem: string
  solution: string
  stack: string[]
  metrics: { label: string; value: string; note: string }[]
  pipeline: PipelineNode[]
  benchmarks?: BenchmarkBar[]
  engineeringDecisions: { title: string; decision: string }[]
  githubUrl: string
  liveUrl?: string
}

export interface ExperienceItem {
  id: string
  period: string
  company: string
  role: string
  location: string
  url?: string
  summary: string
  highlights: string[]
  stack: string[]
}

export interface SkillGroup {
  id: string
  code: string
  title: string
  note: string
  items: { name: string; depth: 'Production' | 'Applied' | 'Foundational' }[]
}

export const PROFILE = {
  name: 'Rajat Sharma',
  monogram: 'RS',
  location: 'Kanpur / New Delhi, India',
  roleHeadline: 'Full-Stack & Web Systems Engineer',
  subHeadline:
    'B.Tech CSE ’27 engineer building end-to-end TypeScript & Next.js web platforms, real-time multiplayer canvases, PostgreSQL backends, and production Python AI pipelines.',
  availability: 'OPEN FOR FULL-STACK / WEB & AI ENGINEER ROLES',
  email: 'rajat.sharma.myid1@gmail.com',
  phone: '+91 9810895404',
  website: 'https://rajatsharma.runs-on.dev',
  resumeUrl: '/Rajat_Sharma_FullStack_Developer.pdf',
  github: 'https://github.com/RajatSharma404',
  linkedin: 'https://www.linkedin.com/in/rajat-sharma-9a053128b',
  leetcode: 'https://leetcode.com/u/RajatSharma404/',
  x: 'https://x.com/RajatSharma404',
  education: {
    institution: 'Kanpur Institute of Technology (AKTU)',
    degree: 'B.Tech in Computer Science & Engineering',
    period: '2023 — 2027',
    cgpa: '7.2 / 10.0',
    class12: '62.8% (Kanpur, India)',
    coursework: [
      'Data Structures & Algorithms',
      'Operating Systems',
      'Database Management Systems',
      'Computer Networks',
      'Object-Oriented Programming',
    ],
  },
  heroTelemetry: [
    { label: 'DSA Tracker Traction', value: '17★ / <80ms' },
    { label: 'NotebookLM FTS5', value: '8.2 ms' },
    { label: 'GraphRAG Ragas', value: '0.931' },
    { label: 'Automated Tests', value: '136+ Pass' },
  ],
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'dsa-tracker',
    index: '01',
    title: 'DSA Tracker Pro',
    subtitle: 'SM-2 / FSRS Spaced Repetition · Execution Tracer · MV3 Sync',
    year: '2025—2026',
    role: 'Creator & Full-Stack Engineer',
    category: 'fullstack',
    tags: ['fullstack', 'systems'],
    featured: true,
    visualKind: 'dsatracker',
    heroMetric: '17★ / <80ms',
    heroMetricLabel: 'GitHub Traction · Indexed PostgreSQL Telemetry',
    summary:
      'Flagship full-stack algorithmic interview workstation deployed at dsa-ready.vercel.app modeling memory decay across 22 curated roadmaps and 460+ problems, featuring an embedded Monaco execution tracer and Manifest V3 Chrome extension for LeetCode sync.',
    problem:
      'Developers grind hundreds of coding problems sequentially and forget optimal patterns within weeks without spaced recall modeling or automatic submission telemetry.',
    solution:
      'Engineered an SM-2/FSRS spaced-repetition engine backed by normalized PostgreSQL + Prisma connection pooling (<80ms reads), an interactive step-by-step code tracer, and zero-friction Chrome submission sync.',
    stack: [
      'Next.js 15',
      'React 19',
      'TypeScript',
      'Express 5',
      'Prisma ORM',
      'PostgreSQL',
      'Monaco Editor',
      'Docker Compose',
    ],
    metrics: [
      { label: 'Roadmaps & Bank', value: '22 / 460+', note: 'Blind 75, NeetCode 150, Grind 169' },
      { label: 'DB Telemetry', value: '<80 ms', note: 'Indexed foreign keys + pooling' },
      { label: '60-Day Retention', value: '95%', note: 'SM-2 / FSRS review scheduling' },
      { label: 'Open Source', value: '17+ Stars', note: 'Live at dsa-ready.vercel.app' },
    ],
    pipeline: [
      {
        id: 'ext',
        stage: '01 · Manifest V3 Submission Sync',
        tech: 'Chrome Extension API',
        detail:
          'Automatically detects accepted LeetCode submissions, runtimes, and memory stats and pushes telemetry cleanly to the dashboard.',
        metric: 'Zero-Friction Sync',
      },
      {
        id: 'fsrs',
        stage: '02 · Memory Decay Scheduler',
        tech: 'SM-2 / FSRS Engine',
        detail:
          'Dynamically shifts next review intervals based on difficulty feedback and historical recall decay across 22 roadmaps.',
        metric: '95% 60-Day Retention',
      },
      {
        id: 'tracer',
        stage: '03 · Live Call-Stack Tracer',
        tech: 'Monaco + Execution Tracer',
        detail:
          'Steps through variable mutations and call-stack frames directly alongside code inside Monaco Editor.',
        metric: 'Interactive Debug',
      },
      {
        id: 'db',
        stage: '04 · Indexed PostgreSQL API',
        tech: 'Express 5 + Prisma ORM',
        detail:
          'Normalized schemas with indexed foreign keys and connection pooling sustaining sub-80ms query telemetry under Docker Compose.',
        metric: '<80 ms Latency',
      },
    ],
    engineeringDecisions: [
      {
        title: 'Normalized Telemetry Indexing',
        decision:
          'Indexed user submission foreign keys with Prisma connection pooling to sustain <80ms reads as submission telemetry logs scaled.',
      },
      {
        title: 'Zero-Knowledge Extension Sync',
        decision:
          'Built Manifest V3 content scripts to capture verdict/runtime telemetry safely without exposing user session credentials.',
      },
    ],
    githubUrl: 'https://github.com/RajatSharma404/DSA-Tracker',
    liveUrl: 'https://dsa-ready.vercel.app',
  },
  {
    id: 'ghost-ai',
    index: '02',
    title: 'Ghost AI',
    subtitle: 'Multiplayer Cloud Architecture Canvas · IaC & STRIDE Audits',
    year: '2025—2026',
    role: 'Creator & Lead Full-Stack Engineer',
    category: 'fullstack',
    tags: ['fullstack', 'python-ai', 'systems'],
    featured: true,
    visualKind: 'ghostai',
    heroMetric: 'Sub-3s',
    heroMetricLabel: 'Natural Language / Voice to Live Multiplayer DAG',
    summary:
      'Autonomous system architect and Figma-grade collaborative canvas converting plain-English or voice prompts into validated DAG topologies, Docker Compose / Terraform / Kubernetes manifests, STRIDE threat audits, OpenAPI 3.0 scaffolds, and FinOps cost estimates.',
    problem:
      'Cloud architecture design relies on static diagrams disconnected from deployable Infrastructure-as-Code, security threat modeling, and live multiplayer team collaboration.',
    solution:
      'Engineered structured tool-calling with Gemini 2.5 Flash over React Flow + Liveblocks WebSockets, adding one-click Git Database API commits and packet-flow SVG simulations.',
    stack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Liveblocks',
      'React Flow',
      'Gemini 2.5 Flash',
      'Trigger.dev',
      'Prisma',
      'PostgreSQL',
      'Docker',
    ],
    metrics: [
      { label: 'Fast-Path Latency', value: '2–4 sec', note: 'Direct Gemini tool-calling' },
      { label: 'IaC Formats', value: '3 Targets', note: 'Docker, Terraform AWS, K8s' },
      { label: 'Multiplayer Sync', value: 'Liveblocks', note: 'Cursors, threads & undo stack' },
      { label: 'Deployment', value: 'Live', note: 'Vercel + Prisma + Blob' },
    ],
    pipeline: [
      {
        id: 'prompt',
        stage: '01 · Voice / Text Architecture Agent',
        tech: 'Web Speech + Gemini 2.5',
        detail:
          'Translates natural-language prompts into structured canvas mutations (addNode, moveNode, addEdge) with hierarchical auto-layout and VPC/CIDR boundaries.',
        metric: 'Sub-3s Synthesis',
      },
      {
        id: 'sync',
        stage: '02 · Conflict-Free Multiplayer',
        tech: 'Liveblocks + Presence',
        detail:
          'Interpolated multiplayer cursors, pinned discussion threads, snapshot version history, and collaborative undo/redo without state divergence.',
        metric: 'Real-Time Sync',
      },
      {
        id: 'audit',
        stage: '03 · STRIDE & FinOps Engine',
        tech: '4-Pillar Auditor',
        detail:
          'Computes 0–100 health scores across security, SPoFs, scalability, and compliance plus AWS/GCP/Azure monthly spend across traffic tiers.',
        metric: 'Live Cost Badges',
      },
      {
        id: 'export',
        stage: '04 · Atomic GitHub & IaC Export',
        tech: 'Octokit Git Data API',
        detail:
          'Generates docker-compose.yml, main.tf, k8s.yaml, and FastAPI/Next.js OpenAPI scaffolds and commits them atomically via Git trees.',
        metric: '1-Click PR/Branch',
      },
    ],
    engineeringDecisions: [
      {
        title: 'Direct Fast-Path + Trigger.dev Fallback',
        decision:
          'Executed fast architecture synthesis directly in-process (2–4s) while routing heavy multi-file audits through durable background jobs with exponential backoff.',
      },
    ],
    githubUrl: 'https://github.com/RajatSharma404/ghost-ai',
    liveUrl: 'https://ghost-ai-rosy-nine.vercel.app',
  },
  {
    id: 'graphrag',
    index: '03',
    title: 'Hybrid GraphRAG Engine',
    subtitle: 'Neo4j Topological Retrieval · Louvain Clustering · React 19 Studio',
    year: '2026',
    role: 'Full-Stack & AI Systems Architect',
    category: 'python-ai',
    tags: ['python-ai', 'fullstack', 'systems'],
    featured: true,
    visualKind: 'graphrag',
    heroMetric: '0.931',
    heroMetricLabel: 'Ragas Composite Score (vs 0.697 Vector Baseline)',
    summary:
      'Built completely from foundational primitives with zero wrapper libraries: FastAPI SSE backend, Neo4j 5.20 Cypher traversals, Louvain modularity clustering, and a React 19 + Three.js 3D WebGL force graph studio.',
    problem:
      'Flat cosine vector search fails completely on multi-hop cross-document queries (A → B → C) and dataset-wide thematic synthesis, pulling noisy chunks and suffering 20–35% hallucination rates.',
    solution:
      'Engineered dual-mode retrieval combining 1–2 hop Cypher subgraph traversals (Local Search) and parallel ThreadPool Map-Reduce over NetworkX Louvain community summaries (Global Search), backed by dense + fulltext Neo4j indexes.',
    stack: [
      'React 19',
      'Three.js',
      'Tailwind v4',
      'Python 3.13',
      'FastAPI',
      'Neo4j 5.20',
      'NetworkX',
      'Ollama',
      'Docker',
    ],
    metrics: [
      { label: 'Ragas Composite', value: '0.931', note: 'vs 0.697 flat vector RAG' },
      { label: 'Context Precision', value: '0.920', note: '+50.8% signal-to-noise gain' },
      { label: 'Faithfulness', value: '0.925', note: 'Grounded in Cypher provenance' },
      { label: 'Multi-Hop Recall', value: '0.920', note: 'vs 0.440 flat baseline' },
    ],
    pipeline: [
      {
        id: 'ingest',
        stage: '01 · Deterministic Chunking',
        tech: 'pypdf + SHA-256',
        detail:
          '600-word sliding window with 100-word overlap, safety-clamped against overlap underflow, generating deterministic 16-char SHA-256 chunk IDs for zero-duplication re-indexing.',
        metric: 'Idempotent Ingestion',
      },
      {
        id: 'extract',
        stage: '02 · Schema Extraction & Repair',
        tech: 'Ollama JSON + Pydantic',
        detail:
          'Temperature 0.0 extraction with markdown fence stripping, outer-brace isolation, and regex trailing-comma repair alongside case-sensitive acronym normalization (ASML, TSMC, IBM).',
        metric: 'Zero Dropped Graphs',
      },
      {
        id: 'cluster',
        stage: '03 · Louvain Community Graph',
        tech: 'Neo4j + python-louvain',
        detail:
          'Projects Neo4j multi-edge weights into NetworkX, partitions communities via Louvain modularity optimization, and summarizes clusters concurrently via ThreadPoolExecutor.',
        metric: '5 Modularity Clusters',
      },
      {
        id: 'retrieve',
        stage: '04 · Dual-Mode SSE Retrieval',
        tech: 'FastAPI + Cypher + Ragas',
        detail:
          'Local Search executes 1–2 hop Cypher traversals; Global Search runs parallel Map-Reduce over CommunitySummary nodes with genuine subgraph grounding passed to Ragas.',
        metric: '0.950 Answer Relevancy',
      },
    ],
    benchmarks: [
      {
        label: 'Context Precision',
        ours: 92.0,
        baseline: 61.0,
        unit: '%',
        oursLabel: '0.920',
        baselineLabel: '0.610',
        higherIsBetter: true,
      },
      {
        label: 'Faithfulness',
        ours: 92.5,
        baseline: 72.0,
        unit: '%',
        oursLabel: '0.925',
        baselineLabel: '0.720',
        higherIsBetter: true,
      },
      {
        label: 'Multi-Hop Recall',
        ours: 92.0,
        baseline: 44.0,
        unit: '%',
        oursLabel: '0.920',
        baselineLabel: '0.440',
        higherIsBetter: true,
      },
    ],
    engineeringDecisions: [
      {
        title: 'ADR 01 · Zero Monolithic Wrappers',
        decision:
          'Wrote chunking, Cypher UNWIND transactions, Louvain partitioning, and SSE streaming from primitives instead of LangChain, giving 100% provenance and debuggable token budgets.',
      },
      {
        title: 'ADR 07 · Decoupled WebGL Render State',
        decision:
          'Moved hover/filter mutations into a synchronized renderStateRef so Three.js runs at 60fps without tearing down React 19 graph simulation state.',
      },
      {
        title: 'ADR 08 · Genuine Subgraph Evaluation',
        decision:
          'Exposed ask_with_context() to feed true retrieved Cypher subgraphs and chunks into Ragas instead of circular self-verification.',
      },
    ],
    githubUrl: 'https://github.com/RajatSharma404/GraphRAG',
  },
  {
    id: 'notebooklm-lite',
    index: '04',
    title: 'NotebookLM-lite',
    subtitle: 'Local-First Hybrid RAG · SQLite FTS5 · React 18 Studio + Extension',
    year: '2026',
    role: 'Full-Stack Systems Architect',
    category: 'fullstack',
    tags: ['fullstack', 'python-ai', 'systems'],
    featured: true,
    visualKind: 'notebooklm',
    heroMetric: '8.2 ms',
    heroMetricLabel: '50k-Chunk FTS5 Lookup (Down from 3,827 ms)',
    summary:
      'Full-stack local research workstation combining a React 18 + Zustand 3-pane UI, Manifest V3 Chrome Clipper, and a hardened FastAPI + SQLite FTS5 + ChromaDB + FlashRank ONNX backend verified by 94 passing tests.',
    problem:
      'In-memory BM25 scans collapsed to 3.8 seconds at 50k chunks, naive LLM chat lacked verifiable claim-level citations, and long studio/audio jobs blocked the FastAPI event loop.',
    solution:
      'Replaced Python scans with SQLite FTS5 Porter-stemmed virtual tables (466× speedup), added FlashRank TinyBERT ONNX re-ranking, claim-containment verification, HTTP 206 audio range streaming, and a 94-test regression gate.',
    stack: [
      'React 18',
      'TypeScript',
      'Zustand',
      'Python',
      'FastAPI',
      'SQLite FTS5 WAL',
      'ChromaDB',
      'FlashRank ONNX',
      'Pytest',
      'Vitest',
    ],
    metrics: [
      { label: '50k FTS5 Latency', value: '8.2 ms', note: 'Down from 3,827.6 ms in-memory' },
      { label: 'Citation Accuracy', value: '>0.95', note: 'With CitationVerifier containment' },
      { label: 'Abstention Accuracy', value: '1.000', note: 'Zero fabricated answers on gaps' },
      { label: 'Test Coverage', value: '94 / 94', note: '47 Pytest + 47 Vitest passing' },
    ],
    pipeline: [
      {
        id: 'parse',
        stage: '01 · Hardened Multi-Parser',
        tech: 'pdfplumber + defusedxml + tiktoken',
        detail:
          'Layout-aware PDF table-to-Markdown extraction, XML bomb defense on DOCX, NFKC normalization, and cl100k_base sentence-boundary chunking (400 tokens / 50 overlap).',
        metric: 'SHA-256 Dedupe',
      },
      {
        id: 'hybrid',
        stage: '02 · FTS5 + Chroma RRF',
        tech: 'SQLite FTS5 + LRU Cache',
        detail:
          'Combines <10ms Porter-stemmed BM25 ranking with all-MiniLM-L6-v2 dense embeddings cached in an O(1) 512-entry LRU cache using Reciprocal Rank Fusion (k=60).',
        metric: '1.000 Recall@4',
      },
      {
        id: 'rerank',
        stage: '03 · Cross-Encoder + Verifier',
        tech: 'FlashRank ONNX + CitationVerifier',
        detail:
          'Quantized ms-marco-TinyBERT-L-2-v2 re-ranks top candidates to Top-6; CitationVerifier scores every [n] claim as verified, partial, or unsupported via SSE.',
        metric: '5.84 ms p95 Loop Lag',
      },
      {
        id: 'audio',
        stage: '04 · Map-Reduce & 206 Audio',
        tech: 'asyncio.Semaphore + Edge-TTS',
        detail:
          'Partitions corpora >12 chunks via Map-Reduce, synthesizes dual-host podcast segments concurrently (Semaphore=3), and serves byte-range HTTP 206 streams for waveform scrubbing.',
        metric: '50%+ Faster TTS',
      },
    ],
    benchmarks: [
      {
        label: '10k Chunks Query Latency',
        ours: 5.0,
        baseline: 781.4,
        unit: 'ms',
        oursLabel: '<5.0 ms',
        baselineLabel: '781.4 ms',
        higherIsBetter: false,
      },
      {
        label: '50k Chunks Query Latency',
        ours: 8.2,
        baseline: 3827.6,
        unit: 'ms',
        oursLabel: '8.2 ms',
        baselineLabel: '3,827.6 ms',
        higherIsBetter: false,
      },
    ],
    engineeringDecisions: [
      {
        title: 'Security-First Local Runtime',
        decision:
          'Enforced path-traversal isolation, filelock atomic .env writes (0600 permissions), header-only Gemini keys, and slowapi rate limits across chat, audio, and studio routes.',
      },
      {
        title: 'Cooperative Async Job Manager',
        decision:
          'Built Semaphore(2) background execution with task cancellation and startup crash recovery plus client socket-disconnect checks to stop wasted LLM tokens.',
      },
    ],
    githubUrl: 'https://github.com/RajatSharma404/NotebookLM-lite',
  },
  {
    id: 'infosys-aipds',
    index: '05',
    title: 'AIPDS Resource Engine',
    subtitle: 'Infosys Internship · Next.js Matching Engine · FastAPI + YOLOv8',
    year: '2026',
    role: 'Full-Stack & AI Project Intern',
    category: 'fullstack',
    tags: ['fullstack', 'python-ai', 'systems'],
    featured: true,
    visualKind: 'aipds',
    heroMetric: '548k / s',
    heroMetricLabel: 'Deterministic Multi-Factor Matching Throughput',
    summary:
      'Enterprise donation allocation platform pairing a Next.js + TypeScript 4-factor matching engine and React Donor/NGO/Admin portals with FastAPI YOLOv8 verification, 384-dim embeddings, 12-state FSM, and SHA-256 OTP/QR handover.',
    problem:
      'Manual charity routing leaves perishable donations expiring, forces donors to guess NGOs, and relies on opaque black-box LLM matching with no audit trail or handover verification.',
    solution:
      'Built an automated pipeline combining cosine semantic similarity (40%), fractional oversupply scoring (20%), Haversine 25km decay (25%), and expiry urgency (15%) with deterministic tie-breaking and auto-cascading SSE alerts.',
    stack: [
      'Next.js',
      'TypeScript',
      'Prisma',
      'PostgreSQL',
      'SSE',
      'Python',
      'FastAPI',
      'YOLOv8',
      'Sentence-Transformers',
    ],
    metrics: [
      { label: 'Benchmark Throughput', value: '548,246/s', note: '10k matches in 18.24 ms' },
      { label: 'Vector Dimension', value: '384-dim', note: 'all-MiniLM-L6-v2 embeddings' },
      { label: 'Food Cutoff Radius', value: '10 km', note: 'Decay λ=5km + 2h safety buffer' },
      { label: 'Lifecycle States', value: '12 States', note: 'Audited FSM + RBAC isolation' },
    ],
    pipeline: [
      {
        id: 'vision',
        stage: '01 · Vision & Embedding Service',
        tech: 'FastAPI + YOLOv8 + MiniLM',
        detail:
          'YOLOv8 verifies donated categories (clothes, books, food, furniture) while FastAPI generates normalized 384-dim semantic vectors stored in PostgreSQL.',
        metric: 'Port 8000 Service',
      },
      {
        id: 'score',
        stage: '02 · 4-Factor Scoring Matrix',
        tech: 'Pure Deterministic TS',
        detail:
          'Evaluates semantic similarity + category alignment (40%), quantity fit (20%), Haversine decay (25%), and expiry urgency (15%) with deterministic ID tie-breaking.',
        metric: '18.24 ms / 10k evals',
      },
      {
        id: 'cascade',
        stage: '03 · Cascade & Auto-Recovery',
        tech: 'State Machine + SSE',
        detail:
          'Offers strictly to Rank #1 NGO; auto-cascades on decline or timeout (4h food / 24h standard) and recovers WAITING_FOR_NGO pools when new NGO demands arrive.',
        metric: 'Zero Starved Offers',
      },
      {
        id: 'handover',
        stage: '04 · Zero-Trust Pickup & Impact',
        tech: 'SHA-256 OTP + HMAC QR',
        detail:
          'Salted SHA-256 OTP with timingSafeEqual + brute-force lockout, HMAC-signed expiring QR tokens, and zero-PII server-rendered SVG impact cards.',
        metric: 'WCAG AA Earthy UI',
      },
    ],
    engineeringDecisions: [
      {
        title: 'Explainable Math Over LLM Routing',
        decision:
          'Replaced opaque LLM ranking with a deterministic 4-factor weighted model generating plain-language audit JSONs in microseconds with zero API cost.',
      },
      {
        title: 'Cross-Platform pgvector Fallback',
        decision:
          'Implemented dynamic detection for Windows PostgreSQL environments lacking compiled vector.dll, falling back seamlessly to exact FLOAT[] cosine scoring.',
      },
    ],
    githubUrl:
      'https://github.com/Springboard-Internship-2026/AI-Driven-Smart-Donation-Management-System-for-Intelligent-Resource-Allocation---Commu-Supp-NOV-2026',
  },
  {
    id: 'agentic-ai',
    index: '06',
    title: 'Local Agentic AI',
    subtitle: 'Offline Python ReAct Tool-Calling Runtime · Ollama + FastAPI',
    year: '2026',
    role: 'Python AI Developer',
    category: 'python-ai',
    tags: ['python-ai', 'systems'],
    featured: false,
    visualKind: 'agentic',
    heroMetric: '0 API Cost',
    heroMetricLabel: '100% Local Autonomous Tool-Dispatch Agent',
    summary:
      'Self-hosted Python ReAct reasoning loop running Qwen 2.5 Coder locally via Ollama, dispatching sandboxed Python code execution, file I/O, web search, and system diagnostics with SQLite memory.',
    problem:
      'Cloud agent frameworks incur recurring token billing and send sensitive local codebase files to third-party APIs.',
    solution:
      'Implemented a modular TOOL_MAP registry over FastAPI + Ollama with deterministic protocol parsing and persistent SQLite conversation state.',
    stack: ['Python 3.10+', 'FastAPI', 'Ollama', 'Qwen 2.5 Coder', 'SQLite', 'Vanilla JS'],
    metrics: [
      { label: 'External Keys', value: 'None', note: 'Runs fully offline via Ollama' },
      { label: 'Core Tools', value: '6 Native', note: 'Code, files, web search, sysinfo' },
      { label: 'Persistence', value: 'SQLite', note: 'Local conversation history' },
    ],
    pipeline: [
      {
        id: 'loop',
        stage: '01 · ReAct Protocol Loop',
        tech: 'backend/agent.py',
        detail:
          'Parses structured TOOL: and INPUT: directives from local Ollama models and feeds execution observations back into context.',
      },
      {
        id: 'tools',
        stage: '02 · Extensible Tool Registry',
        tech: 'TOOL_MAP',
        detail:
          'Safe try/except tool wrappers for search_web, run_code, read_file, write_file, list_files, and get_system_info.',
      },
    ],
    engineeringDecisions: [
      {
        title: 'Minimal Zero-Build UI',
        decision:
          'Kept the control frontend pure HTML/CSS/JS served straight from FastAPI so local setup runs in 3 commands with zero Node overhead.',
      },
    ],
    githubUrl: 'https://github.com/RajatSharma404/Agentic-AI',
  },
  {
    id: 'outpost-zero',
    index: '07',
    title: 'Outpost Zero',
    subtitle: 'NASA Space Apps Mars Engineering Simulator · 200-Seed Monte Carlo',
    year: '2026',
    role: 'Full-Stack & Simulation Engineer',
    category: 'systems',
    tags: ['systems', 'fullstack'],
    featured: false,
    visualKind: 'outpost',
    heroMetric: '34 / 34',
    heroMetricLabel: 'Vitest Suite · 57% Monte Carlo Calibrated Win Rate',
    summary:
      'Deterministic Martian colony logistics simulator balancing a 40,000 kg payload budget, thermodynamic power/water/O2 cycles, and 15 stochastic dust-storm/crisis directives with 100% code-generated SVG cutaways and Web Audio synthesis.',
    problem:
      'STEM space simulators either trivialize life-support physics into arcade timers or bury learners in unreadable equations.',
    solution:
      'Built a pure TypeScript deterministic tick engine validated with a 200-seed Monte Carlo balance harness targeting a 55–75% win band.',
    stack: [
      'Next.js 16',
      'TypeScript Strict',
      'Tailwind v4',
      'Vitest',
      'SVG Engineering Art',
      'Web Audio API',
    ],
    metrics: [
      { label: 'Monte Carlo Balance', value: '57% Win', note: '200-seed verification harness' },
      { label: 'Payload Cap', value: '40,000 kg', note: '12 hardware modules' },
      { label: 'Unit Tests', value: '34 Passed', note: 'Zero-flaky deterministic core' },
      { label: 'External Media', value: '0 Bytes', note: '100% procedural SVG & audio' },
    ],
    pipeline: [
      {
        id: 'sim',
        stage: '01 · Pure Deterministic Kernel',
        tech: 'Strict TypeScript',
        detail:
          'Models solar optical depth (τ), water-jacket shielding, calorie rationing, and brownout shedding with zero side effects.',
      },
      {
        id: 'mc',
        stage: '02 · Automated Balance Benchmark',
        tech: '200-Seed Monte Carlo',
        detail:
          'Verifies simulation difficulty curves mathematically across 200 random crisis seeds during CI.',
      },
    ],
    engineeringDecisions: [
      {
        title: 'Warm Basalt WCAG AAA Telemetry',
        decision:
          'Replaced generic glassmorphism with crisp 0–2px angular dividers, tabular numerals, and non-color SVG pattern fills.',
      },
    ],
    githubUrl: 'https://github.com/RajatSharma404/outpost-zero',
  },
  {
    id: 'chess-eval',
    index: '08',
    title: 'ChessEval',
    subtitle: 'Browser-Native Stockfish 17 WASM Engine · Web Workers',
    year: '2025',
    role: 'Frontend & Web Systems Developer',
    category: 'systems',
    tags: ['systems', 'fullstack'],
    featured: false,
    visualKind: 'chesseval',
    heroMetric: 'Depth 24+',
    heroMetricLabel: 'Zero-Server Client Stockfish 17 WebAssembly',
    summary:
      'Browser-native chess analysis workstation executing Stockfish 17 compiled to WebAssembly on dedicated Web Workers with live centipawn advantage bars, PGN scrubbing, and move-quality classification.',
    problem:
      'Server-side engine evaluation introduces network jitter and heavy backend CPU costs on deep search trees.',
    solution:
      'Offloaded UCI Stockfish 17 WASM binaries to client Web Workers so grandmaster-depth evaluations execute off the UI thread at 60fps.',
    stack: ['TypeScript', 'React 19', 'Stockfish 17 WASM', 'Web Workers', 'chess.js', 'Tailwind CSS'],
    metrics: [
      { label: 'Search Depth', value: '24+ Ply', note: 'Client-side SIMD WASM' },
      { label: 'Server Compute', value: '0%', note: 'Runs entirely on Web Workers' },
      { label: 'Move Labels', value: '6 Tiers', note: 'Brilliant to Blunder detection' },
    ],
    pipeline: [
      {
        id: 'worker',
        stage: '01 · UCI WASM Worker Bridge',
        tech: 'Web Workers + Stockfish 17',
        detail:
          'Streams multipv centipawn scores and forced-mate depths asynchronously without dropping UI frames.',
      },
      {
        id: 'pgn',
        stage: '02 · Interactive Eval Bar & Scrubbing',
        tech: 'chess.js + React',
        detail:
          'Maps FEN/PGN timelines to an animated evaluation bar and best-line arrow overlays.',
      },
    ],
    engineeringDecisions: [
      {
        title: 'Off-Main-Thread Engine Isolation',
        decision:
          'Isolated WASM worker messaging cleanly so drag interactions and eval bar animations remain locked at 60fps during deep search.',
      },
    ],
    githubUrl: 'https://github.com/RajatSharma404/Chess-Eval',
  },
]

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'pradite',
    period: 'JUN 2026 — PRESENT',
    company: 'Pradite',
    role: 'Co-Founder & Full Stack Engineer',
    location: 'Kanpur / New Delhi',
    url: 'https://pradite.com',
    summary:
      'Co-founded a privacy-first BYOK AI developer platform and cloud workspace where user code stays client-local and session memory is cryptographically encrypted.',
    highlights: [
      'Integrated Monaco Editor with real-time token streaming and client-side cancellation tokens to immediately free inference threads on abort.',
      'Enforced Supabase PostgreSQL Row-Level Security (RLS) with sub-50ms validation and libsodium client encryption.',
      'Eliminated listener memory leaks via Zustand selector refactoring, sustaining 60 FPS across multi-tab sessions with Vitest + GitHub Actions CI.',
    ],
    stack: ['React 19', 'TypeScript', 'Monaco', 'WebSockets', 'Supabase RLS', 'libsodium', 'Vitest'],
  },
  {
    id: 'infosys',
    period: 'NOV 2026',
    company: 'Infosys Springboard (AIPDS)',
    role: 'Full-Stack & AI Project Intern',
    location: 'Remote',
    url: 'https://github.com/Springboard-Internship-2026/AI-Driven-Smart-Donation-Management-System-for-Intelligent-Resource-Allocation---Commu-Supp-NOV-2026',
    summary:
      'Built an intelligent resource allocation system pairing Next.js/PostgreSQL deterministic matching with FastAPI computer vision and sentence-transformer embeddings.',
    highlights: [
      'Authored a pure deterministic 4-factor scoring engine benchmarked at 548,246 evaluations/sec (18.24 ms across 10k item-demand pairs).',
      'Engineered YOLOv8 verification + 384-dim all-MiniLM-L6-v2 embeddings in FastAPI communicating with PostgreSQL.',
      'Designed a 12-state finite state machine with salted SHA-256 OTP, HMAC QR handover, and real-time SSE cascading.',
    ],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Python', 'FastAPI', 'YOLOv8', 'SSE'],
  },
  {
    id: 'sparqor',
    period: 'MAY 2026 — JUL 2026',
    company: 'Sparqor Technologies',
    role: 'Software Engineer Intern (Full Stack)',
    location: 'Remote',
    summary:
      'Shipped production features across two client web platforms using Next.js 16, React 19, TypeScript, and PostgreSQL with Gemini API integrations.',
    highlights: [
      'Built backend candidate evaluation modules in Go 1.25 and Node.js with indexed PostgreSQL foreign keys delivering sub-80ms queries.',
      'Diagnosed and resolved asynchronous race conditions, connection pool timeouts, and staging crashes.',
      'Enforced strict TypeScript contracts and modular API error handling in peer code reviews.',
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'PostgreSQL', 'Go 1.25', 'Node.js', 'Gemini API'],
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'fullstack',
    code: '01 / FULL-STACK & WEB ARCHITECTURE',
    title: 'Frontend, APIs & Real-Time UI',
    note: 'End-to-end TypeScript applications built for 60 FPS interaction, strict contracts, and low latency.',
    items: [
      { name: 'TypeScript (Strict) / JS ES6+', depth: 'Production' },
      { name: 'React 19 + Next.js 15/16', depth: 'Production' },
      { name: 'Node.js + Express 5 + WebSockets', depth: 'Production' },
      { name: 'GSAP + Lenis + Framer Motion', depth: 'Production' },
      { name: 'Tailwind CSS + Design Systems', depth: 'Production' },
      { name: 'Monaco Editor & React Flow', depth: 'Applied' },
      { name: 'Three.js / WebGL / WASM Workers', depth: 'Applied' },
      { name: 'Go 1.25 / Java 17 / C++ (DSA)', depth: 'Foundational' },
    ],
  },
  {
    id: 'python-ai',
    code: '02 / PYTHON & AI SYSTEMS',
    title: 'Retrieval, Graph & Model Backends',
    note: 'Built from primitives without wrapper bloat — FTS5, Neo4j, ONNX rerankers, and Ragas evals.',
    items: [
      { name: 'Python 3.13 (Async / Pydantic)', depth: 'Production' },
      { name: 'FastAPI + SSE Streaming', depth: 'Production' },
      { name: 'Hybrid RAG / GraphRAG (Neo4j)', depth: 'Production' },
      { name: 'SQLite FTS5 + ChromaDB', depth: 'Production' },
      { name: 'Ragas / Golden Eval Suites', depth: 'Production' },
      { name: 'Ollama Local LLMs & Gemini API', depth: 'Production' },
      { name: 'Sentence-Transformers & FlashRank', depth: 'Applied' },
      { name: 'YOLOv8 / Multi-Agent Tooling', depth: 'Applied' },
    ],
  },
  {
    id: 'infra',
    code: '03 / DATA, OPS & QUALITY',
    title: 'Persistence, Security & Verification',
    note: 'Production habits: compound indexes, rate limits, Dockerfiles, and automated CI tests.',
    items: [
      { name: 'PostgreSQL + Prisma + SQLAlchemy', depth: 'Production' },
      { name: 'Docker & Docker Compose', depth: 'Production' },
      { name: 'Vitest + Pytest + Playwright', depth: 'Production' },
      { name: 'GitHub Actions CI/CD', depth: 'Production' },
      { name: 'Supabase RLS & Security Hardening', depth: 'Applied' },
      { name: 'AWS (EC2, S3) & Redis', depth: 'Applied' },
      { name: 'ESLint / Ruff / OpenAPI Contracts', depth: 'Production' },
      { name: '160+ DSA (DP, Graphs, Trees)', depth: 'Applied' },
    ],
  },
]

export const HONORS = [
  {
    code: 'H—01',
    title: '160+ Algorithmic Challenges',
    detail: 'LeetCode & Codeforces mastery across Dynamic Programming, Graphs, Trees, and Sliding Window.',
  },
  {
    code: 'H—02',
    title: 'National Hackathon Finalist',
    detail: 'Built, stress-tested, and shipped a full-stack web prototype at Chandigarh University National Hackathon.',
  },
  {
    code: 'H—03',
    title: 'Open-Source Community Adoption',
    detail: 'DSA Tracker Pro (17+ GitHub stars, live on Vercel) and Ghost AI driving developer adoption.',
  },
]
