import { useEffect, useRef } from 'react'

interface TopoFieldCanvasProps {
  theme: 'ink' | 'paper'
}

interface GridPoint {
  ox: number
  oy: number
  x: number
  y: number
  vx: number
  vy: number
  accent: boolean
}

export function TopoFieldCanvas({ theme }: TopoFieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let points: GridPoint[] = []
    let mouse = { x: -9999, y: -9999, active: false }
    let isVisible = true
    let rafId = 0

    const buildGrid = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const spacing = width < 768 ? 34 : 42
      const cols = Math.ceil(width / spacing) + 1
      const rows = Math.ceil(height / spacing) + 1
      points = []

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const ox = c * spacing + (r % 2 === 0 ? 0 : spacing * 0.5)
          const oy = r * spacing
          // Deterministic sparse vermilion calibration points
          const accent = (r * 7 + c * 13) % 29 === 0
          points.push({ ox, oy, x: ox, y: oy, vx: 0, vy: 0, accent })
        }
      }
    }

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height)
      const isInk = theme === 'ink'
      const baseDot = isInk ? 'rgba(242, 239, 233, 0.22)' : 'rgba(18, 18, 16, 0.20)'
      const baseLine = isInk ? 'rgba(242, 239, 233, 0.08)' : 'rgba(18, 18, 16, 0.08)'
      const accentColor = isInk ? '#E84B27' : '#D63D1A'

      const radius = 155
      for (let i = 0; i < points.length; i++) {
        const p = points[i]
        if (!reducedMotion && mouse.active) {
          const dx = p.x - mouse.x
          const dy = p.y - mouse.y
          const dist = Math.hypot(dx, dy)
          if (dist < radius && dist > 0.001) {
            const force = (1 - dist / radius) * 2.4
            p.vx += (dx / dist) * force
            p.vy += (dy / dist) * force
          }
        }

        // Spring back to origin
        p.vx += (p.ox - p.x) * 0.085
        p.vy += (p.oy - p.y) * 0.085
        p.vx *= 0.82
        p.vy *= 0.82
        p.x += p.vx
        p.y += p.vy

        const disp = Math.hypot(p.x - p.ox, p.y - p.oy)
        if (disp > 1.2) {
          ctx.beginPath()
          ctx.moveTo(p.ox, p.oy)
          ctx.lineTo(p.x, p.y)
          ctx.strokeStyle = disp > 10 ? accentColor : baseLine
          ctx.lineWidth = disp > 10 ? 1.15 : 0.8
          ctx.stroke()
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.accent || disp > 12 ? 2.0 : 1.15, 0, Math.PI * 2)
        ctx.fillStyle = p.accent || disp > 12 ? accentColor : baseDot
        ctx.fill()
      }
    }

    const loop = () => {
      if (isVisible) {
        drawFrame()
      }
      if (!reducedMotion) {
        rafId = requestAnimationFrame(loop)
      }
    }

    buildGrid()
    drawFrame()
    if (!reducedMotion) {
      rafId = requestAnimationFrame(loop)
    }

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
      mouse.active =
        mouse.x >= 0 && mouse.x <= rect.width && mouse.y >= 0 && mouse.y <= rect.height
    }

    const onLeave = () => {
      mouse.active = false
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting
      },
      { threshold: 0.05 },
    )
    observer.observe(canvas)

    window.addEventListener('resize', buildGrid)
    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)

    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
      window.removeEventListener('resize', buildGrid)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [theme])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
      aria-hidden="true"
    />
  )
}
