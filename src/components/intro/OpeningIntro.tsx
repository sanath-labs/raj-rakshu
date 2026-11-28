import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { AnimatePresence, animate, motion, useReducedMotion } from 'framer-motion'
import { SkipForward, Volume2, VolumeX } from 'lucide-react'
import { weddingData } from '../../config/weddingData'
import { resolveAsset } from '../../utils/assets'

/**
 * How the video hands over to the website
 * ----------------------------------------
 * 1. FINALE: 1.6s before the video ends, flower petals begin to fall over it.
 * 2. HOLD:   the video finishes on the blessing and the petals keep falling for a moment.
 * 3. REVEAL: the full-screen video pulls back into the arched invitation card, a soft golden
 *            light blooms, the dark surround fades to the moving ivory page, and the names rise in.
 * 4. When the video box lands exactly on the card it is swapped for the same picture
 *    (end.jpg), so the join cannot be seen. Petals carry on drifting on the page.
 */

const FINALE_LEAD_SECONDS = 1.6 // petals start this long before the video ends
const HOLD_AFTER_END_MS = 900 // pause on the last frame (petals falling) before the page opens
const REVEAL_DURATION = 1.35 // seconds for the video to shrink into the card
const CARD_BOTTOM_RADIUS = 22
const EASE: [number, number, number, number] = [0.65, 0, 0.18, 1]

interface Geom {
  left: number
  top: number
  width: number
  height: number
  rTop: number
  rBottom: number
}

const fullGeom = (): Geom => {
  const vw = window.innerWidth
  const vh = window.innerHeight
  const width = Math.min(vw, (vh * 9) / 16)
  return { left: (vw - width) / 2, top: 0, width, height: vh, rTop: 0, rBottom: 0 }
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const mix = (a: Geom, b: Geom, t: number): Geom => ({
  left: lerp(a.left, b.left, t),
  top: lerp(a.top, b.top, t),
  width: lerp(a.width, b.width, t),
  height: lerp(a.height, b.height, t),
  rTop: lerp(a.rTop, b.rTop, t),
  rBottom: lerp(a.rBottom, b.rBottom, t),
})

interface OpeningIntroProps {
  /** The card on the page that the video lands on. */
  targetRef: RefObject<HTMLDivElement>
  /** Called when the petals should start falling. */
  onFinaleStart: () => void
  /** Called when the page starts opening. */
  onRevealStart: () => void
  /** Called when the video has landed on the card. */
  onRevealDone: () => void
}

export default function OpeningIntro({ targetRef, onFinaleStart, onRevealStart, onRevealDone }: OpeningIntroProps) {
  const { intro, couple } = weddingData
  const reduceMotion = useReducedMotion()

  const stageRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const geomRef = useRef<Geom>(fullGeom())
  const startedRef = useRef(false)
  const finaleRef = useRef(false)
  const revealedRef = useRef(false)
  const watchRef = useRef(true)
  const videoFailedRef = useRef(false)
  const holdTimerRef = useRef<number | undefined>(undefined)

  const [started, setStarted] = useState(false)
  const [finale, setFinale] = useState(false)
  const [revealing, setRevealing] = useState(false)
  const [muted, setMuted] = useState(false)

  const apply = useCallback((g: Geom) => {
    geomRef.current = g
    const el = stageRef.current
    if (!el) return
    el.style.left = `${g.left}px`
    el.style.top = `${g.top}px`
    el.style.width = `${g.width}px`
    el.style.height = `${g.height}px`
    el.style.borderRadius = `${g.rTop}px ${g.rTop}px ${g.rBottom}px ${g.rBottom}px`
  }, [])

  // Size the video to the screen before the first paint, and keep it sized on resize.
  useLayoutEffect(() => {
    apply(fullGeom())
    const onResize = () => {
      if (!revealedRef.current) apply(fullGeom())
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [apply])

  // Stop any waiting timer if this component goes away.
  useEffect(() => () => window.clearTimeout(holdTimerRef.current), [])

  const startFinale = useCallback(() => {
    if (finaleRef.current) return
    finaleRef.current = true
    setFinale(true)
    onFinaleStart()
  }, [onFinaleStart])

  const reveal = useCallback(() => {
    if (revealedRef.current) return
    revealedRef.current = true
    watchRef.current = false
    window.clearTimeout(holdTimerRef.current)
    startFinale()
    setRevealing(true)
    onRevealStart()
    window.scrollTo(0, 0)

    // Wait two frames so the page underneath has its layout, then measure the card.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const rect = targetRef.current?.getBoundingClientRect()
        if (!rect) {
          onRevealDone()
          return
        }
        const from = geomRef.current
        const to: Geom = {
          left: rect.left,
          top: rect.top,
          width: rect.width,
          height: rect.height,
          rTop: rect.width / 2,
          rBottom: CARD_BOTTOM_RADIUS,
        }
        animate(0, 1, {
          duration: reduceMotion ? 0.01 : REVEAL_DURATION,
          ease: EASE,
          onUpdate: (t) => apply(mix(from, to, t)),
          onComplete: onRevealDone,
        })
      }),
    )
  }, [apply, onRevealDone, onRevealStart, reduceMotion, startFinale, targetRef])

  // Watch the playhead: start the petals shortly before the video finishes.
  useEffect(() => {
    if (!started) return
    let raf = 0
    const loop = () => {
      const v = videoRef.current
      if (v && watchRef.current && Number.isFinite(v.duration) && v.duration > 0) {
        if (v.duration - v.currentTime <= FINALE_LEAD_SECONDS) startFinale()
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [started, startFinale])

  // Video finished: hold on the last frame while petals fall, then open the page.
  const handleEnded = useCallback(() => {
    watchRef.current = false
    startFinale()
    window.clearTimeout(holdTimerRef.current)
    holdTimerRef.current = window.setTimeout(reveal, reduceMotion ? 0 : HOLD_AFTER_END_MS)
  }, [reduceMotion, reveal, startFinale])

  const start = useCallback(async () => {
    if (startedRef.current) return
    startedRef.current = true
    setStarted(true)
    const v = videoRef.current
    if (!v || videoFailedRef.current) {
      reveal()
      return
    }
    v.currentTime = 0
    v.muted = false
    setMuted(false)
    try {
      await v.play()
    } catch {
      // Some browsers refuse sound: play silently instead of failing.
      v.muted = true
      setMuted(true)
      try {
        await v.play()
      } catch {
        reveal()
      }
    }
  }, [reveal])

  // Skip: jump to the final frame first, so the card matches the picture on the page.
  const skip = useCallback(() => {
    const v = videoRef.current
    watchRef.current = false
    startFinale()
    if (!v || !Number.isFinite(v.duration)) {
      reveal()
      return
    }
    v.pause()
    const onSeeked = () => {
      v.removeEventListener('seeked', onSeeked)
      window.clearTimeout(holdTimerRef.current)
      holdTimerRef.current = window.setTimeout(reveal, reduceMotion ? 0 : 500)
    }
    v.addEventListener('seeked', onSeeked)
    v.currentTime = Math.max(0, v.duration - 0.01)
    holdTimerRef.current = window.setTimeout(reveal, 1200) // safety net if 'seeked' never fires
  }, [reduceMotion, reveal, startFinale])

  const toggleMute = useCallback(() => {
    const v = videoRef.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
  }, [])

  return (
    <>
      {/* dark surround, fades out as the ivory page arrives */}
      <motion.div
        aria-hidden
        className="fixed inset-0 z-20"
        style={{ background: 'radial-gradient(circle at 50% 35%, #4a1c28 0%, #1b0a10 75%)' }}
        initial={false}
        animate={{ opacity: revealing ? 0 : 1 }}
        transition={{ duration: 0.9, ease: 'easeInOut' }}
      />

      {/* the video box. Its position and size are driven by apply() */}
      <div ref={stageRef} className="fixed z-30 overflow-hidden bg-black [container-type:inline-size]">
        <video
          ref={videoRef}
          src={resolveAsset(intro.video)}
          poster={resolveAsset(intro.poster)}
          className="absolute inset-0 h-full w-full object-cover"
          playsInline
          preload="auto"
          onEnded={handleEnded}
          onError={() => {
            videoFailedRef.current = true
          }}
        />

        {/* "Tap to open" sits on the door */}
        <AnimatePresence>
          {!started && (
            <motion.div
              key="gate"
              className="absolute inset-0 cursor-pointer"
              onClick={start}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            >
              <GoldDust />
              <button
                type="button"
                onClick={start}
                aria-label="Tap to open our wedding invitation"
                className="absolute left-1/2 top-[57%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#f0d08c]/85 bg-[#341620]/70 px-[9cqw] py-[3.2cqw] text-center shadow-[0_8px_30px_rgba(40,16,22,0.35)] backdrop-blur-sm transition-transform active:scale-[0.97]"
              >
                <motion.span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-full border border-[#f0d08c]"
                  animate={reduceMotion ? undefined : { scale: [1, 1.5], opacity: [0.85, 0] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
                />
                <span className="block font-serif text-[7cqw] font-semibold italic leading-none text-[#fff3d6]">
                  Tap to open
                </span>
                <span className="mt-[1.6cqw] block text-[3.4cqw] tracking-wide text-[#f3dfb3]">
                  our wedding invitation
                </span>
              </button>
              <p className="absolute left-0 right-0 top-[68%] px-[8cqw] text-center font-serif text-[6.2cqw] italic text-maroon">
                {couple.bride} &amp; {couple.groom}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* sound and skip while the video plays */}
        <AnimatePresence>
          {started && !finale && (
            <motion.div
              key="controls"
              className="absolute inset-x-3 top-3 flex items-center justify-between"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#281016]/55 px-4 text-sm text-[#fff3d6] backdrop-blur-sm"
              >
                {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                {muted ? 'Sound off' : 'Sound on'}
              </button>
              <button
                type="button"
                onClick={skip}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#281016]/55 px-4 text-sm text-[#fff3d6] backdrop-blur-sm"
              >
                Skip
                <SkipForward size={16} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* one soft golden light bloom as the video pulls back */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[35]"
        style={{
          background: 'radial-gradient(circle at 50% 45%, rgba(255, 222, 150, 0.55), rgba(255, 222, 150, 0) 60%)',
        }}
        initial={{ opacity: 0 }}
        animate={revealing && !reduceMotion ? { opacity: [0, 0.9, 0] } : { opacity: 0 }}
        transition={{ duration: 1.4, times: [0, 0.35, 1], ease: 'easeInOut' }}
      />
    </>
  )
}

/** A few drifting gold specks on the door screen. Skipped for reduced motion. */
function GoldDust() {
  const reduceMotion = useReducedMotion()
  const dots = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        left: (i * 37) % 100,
        size: 3 + (i % 3) * 2,
        delay: (i % 8) * 0.6,
        duration: 6 + (i % 5),
        drift: (i % 2 ? 1 : -1) * (10 + (i % 4) * 6),
      })),
    [],
  )
  if (reduceMotion) return null
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((d, i) => (
        <motion.span
          key={i}
          className="absolute bottom-[-10px] rounded-full bg-[#f3d58a]"
          style={{
            left: `${d.left}%`,
            width: d.size,
            height: d.size,
            boxShadow: '0 0 8px 2px rgba(243, 213, 138, 0.7)',
          }}
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: '-95vh', x: [0, d.drift, 0], opacity: [0, 0.9, 0] }}
          transition={{ duration: d.duration, delay: d.delay, repeat: Infinity, ease: 'easeOut' }}
        />
      ))}
    </div>
  )
}
