import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ArrowDownRight, ArrowUpRight, Download, Sparkles } from 'lucide-react'
import { PROFILE } from '@/data/portfolioData'
import { TopoFieldCanvas } from './TopoFieldCanvas'
import { tactileSound } from '@/lib/sound'

interface HeroSectionProps {
  theme: 'ink' | 'paper'
  ready: boolean
  onExploreWork: () => void
  onOpenResume: () => void
}

const TICKER_ITEMS = [
  'DSA TRACKER PRO // 17★ · <80MS DB',
  'GHOST AI // MULTIPLAYER DAG + IAC',
  'PRADITE // MONACO + SUPABASE RLS',
  'HYBRID GRAPHRAG // RAGAS 0.931',
  'NOTEBOOKLM-LITE // 8.2 MS FTS5',
  'INFOSYS AIPDS // 548,246 EVALS/SEC',
  'STOCKFISH 17 WASM // DEPTH 24+',
]

export function HeroSection({
  theme,
  ready,
  onExploreWork,
  onOpenResume,
}: HeroSectionProps) {
  const rootRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!ready || !rootRef.current) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const ctx = gsap.context(() => {
      gsap.from('[data-hero-reveal]', {
        y: 36,
        opacity: 0,
        duration: 0.95,
        stagger: 0.08,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
      })
    }, rootRef)

    return () => ctx.revert()
  }, [ready])

  return (
    <section
      id="hero"
      ref={rootRef}
      className="relative flex min-h-screen flex-col justify-between border-b border-[var(--rule)] pt-14 overflow-hidden"
    >
      {/* Tactile topographic vector field */}
      <TopoFieldCanvas theme={theme} />

      <div className="editorial-container relative z-10 flex flex-1 flex-col justify-center py-12 md:py-16">
        {/* Top Meta Strip */}
        <div
          data-hero-reveal
          className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--rule)] pb-4 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--ink-muted)]"
        >
          <span className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 bg-[var(--accent)]" />
            {PROFILE.availability}
          </span>
          <span>B.TECH CSE ’27 · KANPUR INSTITUTE OF TECHNOLOGY</span>
        </div>

        {/* Main 12-Col Editorial Grid */}
        <div className="grid grid-cols-12 items-end gap-8 lg:gap-10">
          <div className="col-span-12 min-w-0 @container lg:col-span-8">
            <h1 className="font-display text-[clamp(1.65rem,7.8cqi,4.35rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em] text-[var(--ink)]">
              <span data-hero-reveal className="block whitespace-nowrap">
                FULL-STACK &amp;
              </span>
              <span data-hero-reveal className="mt-1 flex flex-wrap items-baseline gap-x-3 sm:gap-x-4">
                <em className="font-serif-editorial text-[clamp(2.25rem,10.2cqi,5.6rem)] font-normal lowercase italic tracking-[-0.02em] text-[var(--accent)]">
                  Web
                </em>
                <span>ENGINEER</span>
              </span>
            </h1>

            <p
              data-hero-reveal
              className="mt-8 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)] md:text-xl"
            >
              {PROFILE.subHeadline}
            </p>

            {/* Primary Action Row */}
            <div data-hero-reveal className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  tactileSound.playClick()
                  onExploreWork()
                }}
                data-cursor="SCROLL"
                className="group inline-flex items-center gap-3 border border-[var(--accent)] bg-[var(--accent)] px-6 py-3.5 font-mono-tech text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent-ink)] transition-transform duration-300 hover:-translate-y-0.5"
              >
                <span>Inspect Flagship Systems</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={() => {
                  tactileSound.playClick()
                  onOpenResume()
                }}
                data-cursor="OPEN"
                className="inline-flex items-center gap-2 border border-[var(--rule-strong)] bg-[var(--bg-panel)] px-5 py-3.5 font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>Engineering Dossier</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>

              <a
                href={PROFILE.resumeUrl}
                download="Rajat_Sharma_FullStack_Developer.pdf"
                data-cursor="RESUME PDF"
                className="inline-flex items-center gap-2 border border-[var(--rule-strong)] bg-[var(--bg-elevated)] px-5 py-3.5 font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Resume PDF</span>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                data-cursor="GITHUB ↗"
                className="inline-flex items-center gap-2 px-3 py-2 font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)] underline decoration-[var(--rule-strong)] underline-offset-4 transition-colors hover:text-[var(--ink)] hover:decoration-[var(--accent)]"
              >
                GitHub / RajatSharma404
              </a>
            </div>
          </div>

          {/* Right Portrait & Verified Dossier Card */}
          <div data-hero-reveal className="col-span-12 lg:col-span-4">
            <div className="border border-[var(--rule-strong)] bg-[var(--bg-panel)] p-3 shadow-[var(--shadow-card)]">
              <div className="relative aspect-[4/4.0] w-full overflow-hidden border border-[var(--rule)] bg-[#0b0b0a]">
                <img
                  src="/rajat-portrait.png"
                  alt="Portrait of Rajat Sharma"
                  className="h-full w-full object-cover object-[50%_12%] scale-[1.12] grayscale contrast-[1.08] transition-all duration-700 hover:grayscale-0 hover:scale-[1.14]"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between border border-[var(--rule)] bg-[var(--bg-elevated)] px-3 py-2 font-mono-tech text-[10px] uppercase tracking-[0.14em]">
                <span className="text-[var(--ink)]">PRADITE · CO-FOUNDER</span>
                <span className="text-[var(--accent)]">INFOSYS AIPDS</span>
              </div>

              {/* Verified Telemetry Grid */}
              <div className="mt-3 grid grid-cols-2 gap-px bg-[var(--rule)] border border-[var(--rule)]">
                {PROFILE.heroTelemetry.map((item) => (
                  <div key={item.label} className="bg-[var(--bg-elevated)] p-2.5">
                    <div className="font-mono-tech text-base font-medium text-[var(--ink)] md:text-lg">
                      {item.value}
                    </div>
                    <div className="mt-0.5 font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Kinetic Ticker */}
      <div className="relative z-10 border-t border-[var(--rule)] bg-[var(--bg-elevated)] py-3 overflow-hidden">
        <div className="marquee-track flex items-center gap-8 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <Sparkles className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
