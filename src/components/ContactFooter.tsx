import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Download, FileText } from 'lucide-react'
import { PROFILE } from '@/data/portfolioData'
import { tactileSound } from '@/lib/sound'

interface ContactFooterProps {
  onOpenResume: () => void
}

export function ContactFooter({ onOpenResume }: ContactFooterProps) {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    tactileSound.playClick()
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <footer id="contact" className="bg-[var(--bg-elevated)] py-20 md:py-28">
      <div className="editorial-container">
        <div className="border-b border-[var(--rule-strong)] pb-12">
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
            06 // OPEN FOR 2026—2027 ROLES
          </div>
          <h2 className="mt-4 font-display text-[clamp(2.4rem,1.4rem+4.8vw,6.2rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em] text-[var(--ink)]">
            Let&apos;s build{' '}
            <em className="font-serif-editorial font-normal lowercase italic text-[var(--accent)]">
              systems
            </em>{' '}
            that hold up.
          </h2>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={copyEmail}
              data-cursor="COPY"
              className="inline-flex items-center gap-3 border border-[var(--accent)] bg-[var(--accent)] px-6 py-4 font-mono-tech text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-ink)] transition-transform hover:-translate-y-0.5"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? 'Copied Email to Clipboard' : PROFILE.email}</span>
            </button>

            <a
              href={PROFILE.resumeUrl}
              download="Rajat_Sharma_FullStack_Developer.pdf"
              data-cursor="RESUME PDF"
              className="inline-flex items-center gap-2 border border-[var(--rule-strong)] bg-[var(--bg-panel)] px-5 py-4 font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume PDF</span>
            </a>

            <button
              type="button"
              onClick={() => {
                tactileSound.playClick()
                onOpenResume()
              }}
              data-cursor="DOSSIER"
              className="inline-flex items-center gap-2 border border-[var(--rule-strong)] bg-[var(--bg-panel)] px-5 py-4 font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <FileText className="h-4 w-4" />
              <span>View / Print Dossier</span>
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-6 font-mono-tech text-xs text-[var(--ink-muted)]">
          <div className="flex flex-wrap gap-6">
            {[
              { label: 'GITHUB', url: PROFILE.github },
              { label: 'LINKEDIN', url: PROFILE.linkedin },
              { label: 'LEETCODE', url: PROFILE.leetcode },
              { label: 'X / TWITTER', url: PROFILE.x },
            ].map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                data-cursor="OPEN ↗"
                className="inline-flex items-center gap-1 text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent)]"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span>{PROFILE.location}</span>
            <span>·</span>
            <span>{PROFILE.phone}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
