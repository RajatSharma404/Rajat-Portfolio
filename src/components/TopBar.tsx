import { useEffect, useState } from 'react'
import { Command, FileText, Moon, Sun, Volume2, VolumeX } from 'lucide-react'
import { tactileSound } from '@/lib/sound'

interface TopBarProps {
  theme: 'ink' | 'paper'
  onToggleTheme: () => void
  onOpenPalette: () => void
  onOpenResume: () => void
  onNavigate: (sectionId: string) => void
  activeSection: string
}

const NAV_ITEMS = [
  { id: 'work', num: '01', label: 'WORK' },
  { id: 'archive', num: '02', label: 'ARCHIVE' },
  { id: 'lab', num: '03', label: 'LAB' },
  { id: 'experience', num: '04', label: 'EXPERIENCE' },
  { id: 'contact', num: '05', label: 'CONTACT' },
]

export function TopBar({
  theme,
  onToggleTheme,
  onOpenPalette,
  onOpenResume,
  onNavigate,
  activeSection,
}: TopBarProps) {
  const [istClock, setIstClock] = useState('')
  const [soundOn, setSoundOn] = useState(false)

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date())
        setIstClock(formatted)
      } catch {
        setIstClock('IST LIVE')
      }
    }
    updateClock()
    const id = window.setInterval(updateClock, 1000)
    return () => window.clearInterval(id)
  }, [])

  const toggleSound = () => {
    const next = !soundOn
    setSoundOn(next)
    tactileSound.setEnabled(next)
  }

  return (
    <header className="no-print fixed inset-x-0 top-0 z-50 border-b border-[var(--rule)] bg-[var(--bg-glass)] backdrop-blur-md">
      <div className="editorial-container flex h-14 items-center justify-between gap-4">
        {/* Left Identity & Live Telemetry */}
        <button
          type="button"
          onClick={() => {
            tactileSound.playTick()
            onNavigate('hero')
          }}
          data-cursor="TOP"
          className="flex items-center gap-3 text-left group"
        >
          <span className="flex h-7 w-7 items-center justify-center border border-[var(--rule-strong)] bg-[var(--bg-panel)] font-serif-editorial italic text-base transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
            RS
          </span>
          <div className="hidden sm:flex flex-col leading-none">
            <span className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink)]">
              RAJAT SHARMA
            </span>
            <span className="mt-0.5 flex items-center gap-1.5 font-mono-tech text-[10px] text-[var(--ink-muted)]">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--ok)] animate-pulse" />
              IN · {istClock || '00:00:00'} IST
            </span>
          </div>
        </button>

        {/* Center Editorial Navigation */}
        <nav aria-label="Primary sections" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  tactileSound.playTick(840)
                  onNavigate(item.id)
                }}
                className={`relative px-3 py-1.5 font-mono-tech text-[11px] tracking-[0.14em] transition-colors ${
                  isActive
                    ? 'text-[var(--ink)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                <span className="mr-1.5 text-[var(--accent)]">{item.num}</span>
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-3 -bottom-[1px] h-[2px] bg-[var(--accent)]" />
                )}
              </button>
            )
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              tactileSound.playClick()
              onOpenResume()
            }}
            data-cursor="RESUME"
            className="hidden sm:inline-flex items-center gap-1.5 border border-[var(--rule-strong)] bg-[var(--bg-panel)] px-2.5 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={() => {
              tactileSound.playClick()
              onOpenPalette()
            }}
            data-cursor="CMD"
            className="inline-flex items-center gap-1.5 border border-[var(--rule-strong)] bg-[var(--bg-panel)] px-2.5 py-1.5 font-mono-tech text-[11px] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)]"
            aria-label="Open command palette"
          >
            <Command className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span className="hidden md:inline">K</span>
          </button>

          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundOn ? 'Mute tactile audio' : 'Enable tactile audio'}
            title={soundOn ? 'Tactile audio ON' : 'Enable subtle tactile clicks'}
            className={`inline-flex h-8 w-8 items-center justify-center border transition-colors ${
              soundOn
                ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'border-[var(--rule)] bg-[var(--bg-panel)] text-[var(--ink-muted)] hover:border-[var(--rule-strong)] hover:text-[var(--ink)]'
            }`}
          >
            {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => {
              tactileSound.playClick(600)
              onToggleTheme()
            }}
            aria-label={`Switch to ${theme === 'ink' ? 'Paper light' : 'Carbon ink dark'} theme`}
            title={`Switch to ${theme === 'ink' ? 'Archival Paper' : 'Obsidian Ink'}`}
            className="inline-flex h-8 w-8 items-center justify-center border border-[var(--rule)] bg-[var(--bg-panel)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            {theme === 'ink' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>
    </header>
  )
}
