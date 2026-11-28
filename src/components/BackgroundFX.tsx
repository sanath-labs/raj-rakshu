import { useMemo } from 'react'
import { motion } from 'framer-motion'

/**
 * The moving background behind the invitation page:
 *  - a soft ivory-to-blush base
 *  - golden and rose glows that slowly drift
 *  - a big faint mandala that turns very slowly
 *  - tiny gold sparkles that float upward
 * Pure CSS animation (see index.css), so it stays smooth on phones.
 * Reduced-motion visitors get the still version.
 */
export default function BackgroundFX({ visible }: { visible: boolean }) {
  const sparkles = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        left: (i * 53 + 7) % 100,
        size: 5 + (i % 4) * 3,
        duration: 16 + (i % 6) * 3,
        delay: (i * 1.7) % 20,
      })),
    [],
  )

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[5] overflow-hidden bg-gradient-to-b from-ivory via-cream to-[#F1D9DC]"
      initial={false}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.9, ease: 'easeInOut' }}
    >
      {/* drifting glows */}
      <div
        className="fx-anim fx-drift-a absolute -left-[20vmax] -top-[20vmax] h-[80vmax] w-[80vmax] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(201,164,92,0.30), rgba(201,164,92,0) 65%)' }}
      />
      <div
        className="fx-anim fx-drift-b absolute -bottom-[25vmax] -right-[20vmax] h-[85vmax] w-[85vmax] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(233,121,155,0.24), rgba(233,121,155,0) 65%)' }}
      />
      <div
        className="fx-anim fx-drift-a absolute left-[30%] top-[40%] h-[50vmax] w-[50vmax] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(255,214,150,0.28), rgba(255,214,150,0) 65%)' }}
      />

      {/* slow mandala */}
      <div className="absolute inset-0 grid place-items-center">
        <Mandala />
      </div>

      {/* floating gold sparkles */}
      {sparkles.map((s, i) => (
        <span
          key={i}
          className="fx-anim fx-rise absolute rounded-full"
          style={{
            left: `${s.left}%`,
            bottom: '-24px',
            width: s.size,
            height: s.size,
            background: 'radial-gradient(circle, rgba(222,184,106,0.95), rgba(222,184,106,0) 70%)',
            animationDuration: `${s.duration}s`,
            animationDelay: `-${s.delay}s`,
          }}
        />
      ))}
    </motion.div>
  )
}

function Mandala() {
  const ringA = useMemo(() => Array.from({ length: 16 }, (_, i) => i * 22.5), [])
  const ringB = useMemo(() => Array.from({ length: 12 }, (_, i) => i * 30 + 15), [])
  const ringC = useMemo(() => Array.from({ length: 8 }, (_, i) => i * 45), [])
  return (
    <svg
      viewBox="-100 -100 200 200"
      className="fx-anim fx-spin h-[min(130vmin,1100px)] w-[min(130vmin,1100px)] opacity-[0.16]"
      fill="none"
      stroke="#C9A45C"
      strokeWidth="0.5"
    >
      <circle r="96" />
      <circle r="72" />
      <circle r="46" />
      <circle r="20" />
      {ringA.map((a) => (
        <ellipse key={`a${a}`} cx="0" cy="-82" rx="8" ry="16" transform={`rotate(${a})`} />
      ))}
      {ringB.map((a) => (
        <ellipse key={`b${a}`} cx="0" cy="-58" rx="6.5" ry="13" transform={`rotate(${a})`} />
      ))}
      {ringC.map((a) => (
        <ellipse key={`c${a}`} cx="0" cy="-33" rx="5" ry="10" transform={`rotate(${a})`} />
      ))}
      <circle r="5" />
    </svg>
  )
}
