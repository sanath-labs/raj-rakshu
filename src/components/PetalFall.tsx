import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

/**
 * Falling flower petals, drawn on one canvas (light on phones).
 *   off     = nothing
 *   burst   = a shower of petals (end of the video and the page opening)
 *   ambient = a few slow petals that keep drifting on the page
 */
export type PetalMode = 'off' | 'burst' | 'ambient'

interface Petal {
  x: number
  y: number
  size: number
  vy: number
  vx: number
  swayAmp: number
  swayFreq: number
  phase: number
  rot: number
  rotSpeed: number
  flip: number
  flipSpeed: number
  colors: [string, string]
  alpha: number
}

// blush pinks, white and marigold gold
const PALETTE: [string, string][] = [
  ['#fde4ea', '#f4a6bb'],
  ['#f9c6d3', '#e9799b'],
  ['#ffffff', '#f6d3dc'],
  ['#f7b6c8', '#d9587f'],
  ['#ffe9b0', '#ffc857'],
  ['#ffd98a', '#f5a623'],
]

const rand = (a: number, b: number) => a + Math.random() * (b - a)

export default function PetalFall({ mode }: { mode: PetalMode }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const modeRef = useRef<PetalMode>(mode)
  const seedRef = useRef<(() => void) | null>(null)
  const reduceMotion = useReducedMotion()

  // Tell the animation loop which mode we are in. A burst starts with petals already on screen.
  useEffect(() => {
    modeRef.current = mode
    if (mode === 'burst') seedRef.current?.()
  }, [mode])

  useEffect(() => {
    if (reduceMotion) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = 0
    let h = 0
    let dpr = 1
    const petals: Petal[] = []

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
    }

    const make = (yMin: number, yMax: number): Petal => {
      const burst = modeRef.current === 'burst'
      const small = w < 640 ? 0.85 : 1
      const calm = burst ? 1 : 0.45
      return {
        x: rand(-20, w + 20),
        y: rand(yMin, yMax),
        size: burst ? rand(10, 21) * small : rand(7, 14) * small,
        vy: rand(120, 230) * calm,
        vx: rand(-8, 22) * calm,
        swayAmp: rand(18, 46) * calm,
        swayFreq: rand(0.9, 2.1),
        phase: rand(0, Math.PI * 2),
        rot: rand(0, Math.PI * 2),
        rotSpeed: rand(-1.6, 1.6),
        flip: rand(0, Math.PI * 2),
        flipSpeed: rand(1.5, 4),
        colors: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        alpha: burst ? rand(0.8, 0.98) : rand(0.45, 0.7),
      }
    }

    seedRef.current = () => {
      for (let i = 0; i < 30; i++) petals.push(make(-h * 0.1, h * 0.4))
    }

    const drawPetal = (p: Petal) => {
      const s = p.size
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rot)
      ctx.scale(Math.max(0.15, Math.abs(Math.cos(p.flip))), 1) // tumbling flutter
      ctx.beginPath()
      ctx.moveTo(0, -s)
      ctx.bezierCurveTo(s * 0.75, -s * 0.65, s * 0.7, s * 0.5, 0, s)
      ctx.bezierCurveTo(-s * 0.7, s * 0.5, -s * 0.75, -s * 0.65, 0, -s)
      ctx.closePath()
      const g = ctx.createLinearGradient(0, -s, 0, s)
      g.addColorStop(0, p.colors[0])
      g.addColorStop(1, p.colors[1])
      ctx.globalAlpha = p.alpha
      ctx.fillStyle = g
      ctx.fill()
      ctx.restore()
    }

    resize()
    window.addEventListener('resize', resize)

    let raf = 0
    let last = performance.now()
    let spawnAcc = 0

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const m = modeRef.current
      const target = (m === 'burst' ? 70 : m === 'ambient' ? 14 : 0) * (w < 640 ? 0.7 : 1)
      const rate = m === 'burst' ? 38 : 4 // new petals per second

      if (petals.length < target) {
        spawnAcc += rate * dt
        while (spawnAcc >= 1 && petals.length < target) {
          petals.push(make(-60, -10))
          spawnAcc -= 1
        }
      }

      if (petals.length > 0 || m !== 'off') {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        ctx.clearRect(0, 0, w, h)
        for (let i = petals.length - 1; i >= 0; i--) {
          const p = petals[i]
          p.phase += p.swayFreq * dt
          p.x += (p.vx + Math.sin(p.phase) * p.swayAmp) * dt
          p.y += p.vy * dt
          p.rot += p.rotSpeed * dt
          p.flip += p.flipSpeed * dt
          if (p.y - p.size > h || p.x < -80 || p.x > w + 80) {
            petals.splice(i, 1)
            continue
          }
          drawPetal(p)
        }
      }
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      seedRef.current = null
    }
  }, [reduceMotion])

  if (reduceMotion) return null
  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-[60]" />
}
