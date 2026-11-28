import type { RefObject } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { weddingData } from '../config/weddingData'
import { resolveAsset } from '../utils/assets'
import { formatWeddingDate, formatWeddingTime } from '../utils/date'
import type { Phase } from '../types/phase'

interface HeroProps {
  phase: Phase
  /** The video lands on this card. App.tsx passes the same ref to the intro. */
  cardRef: RefObject<HTMLDivElement>
}

export default function Hero({ phase, cardRef }: HeroProps) {
  const { couple, wedding, hero, intro } = weddingData
  const reduceMotion = useReducedMotion()
  const shown = phase === 'revealing' || phase === 'site'

  const container: Variants = {
    hidden: {},
    show: {
      transition: {
        // wait until the video is nearly home, then bring the words in one by one
        delayChildren: reduceMotion ? 0 : 1.0,
        staggerChildren: reduceMotion ? 0 : 0.16,
      },
    },
  }
  const item: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 18 },
    show: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0.2 : 0.8, ease: 'easeOut' } },
  }

  return (
    <section
      id="home"
      className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden px-6 py-14 lg:px-16"
    >
      <div className="mx-auto grid w-full max-w-5xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
        {/* the invitation card (the video becomes this) */}
        <div className="relative mx-auto w-[78%] max-w-[360px] lg:justify-self-end">
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            initial={false}
            animate={{ opacity: phase === 'site' ? 1 : 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="arch absolute -inset-2 border border-champagne/70" />
            <div className="arch absolute inset-0 shadow-card" />
          </motion.div>
          <div ref={cardRef} className="arch relative aspect-[9/14] w-full overflow-hidden bg-beige">
            <img
              src={resolveAsset(intro.endFrame)}
              alt={intro.endFrameAlt}
              className="h-full w-full object-cover"
              draggable={false}
            />
          </div>
        </div>

        {/* names and date */}
        <motion.div
          className="text-center lg:text-left"
          variants={container}
          initial="hidden"
          animate={shown ? 'show' : 'hidden'}
        >
          <motion.p variants={item} className="font-serif text-xl italic text-gold-dark">
            {hero.announcement}
          </motion.p>
          <motion.h1 variants={item} className="mt-4 font-serif font-medium leading-[1.02] text-maroon">
            <span className="block text-6xl sm:text-7xl">{couple.bride}</span>
            <span className="my-2 block text-4xl italic text-rose sm:text-5xl">&amp;</span>
            <span className="block text-6xl sm:text-7xl">{couple.groom}</span>
          </motion.h1>
          <motion.p variants={item} className="mx-auto mt-6 max-w-sm font-serif text-xl leading-snug text-maroon/90 lg:mx-0">
            {hero.invitation}
          </motion.p>
          <motion.div variants={item} className="mt-6">
            <p className="font-serif text-2xl font-semibold text-maroon">
              {formatWeddingDate(wedding.dateTime, wedding.timeZone)}
            </p>
            <p className="mt-1 text-sm text-maroon/75">
              {formatWeddingTime(wedding.dateTime, wedding.timeZone)} in {wedding.city}
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
