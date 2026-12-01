import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { weddingData } from "../config/weddingData";
import ScrollReveal from "./ScrollReveal";
import SafeImage from "./SafeImage";

const SLIDE_INTERVAL_MS = 5000;

export default function LoveStory() {
  const stories = weddingData.loveStory;
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [autoPlay, setAutoPlay] = useState(true);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const goTo = (nextIdx: number) => {
    const normalized = (nextIdx + stories.length) % stories.length;
    setDirection(nextIdx > index ? 1 : -1);
    setIndex(normalized);
  };

  useEffect(() => {
    if (!autoPlay || stories.length <= 1) return;
    const id = window.setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % stories.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [autoPlay, stories.length]);

  if (!stories.length) return null;
  const current = stories[index];

  return (
    <section id="story" className="py-20 md:py-28 px-4 sm:px-6 md:px-8 bg-cream overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal className="text-center mb-12">
          <p className="font-sans text-xs uppercase tracking-[0.25em] text-gold-dark mb-3">
            The Journey
          </p>
          <h2 className="font-serif italic text-4xl md:text-5xl text-maroon-dark">
            Our Love Story
          </h2>
          <div className="w-24 h-px bg-gold/50 mx-auto mt-6" />
        </ScrollReveal>

        {/* Cinematic Motion Slider */}
        <div
          className="relative bg-white/70 backdrop-blur-md rounded-3xl border border-gold/30 shadow-xl overflow-hidden"
          onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchStartX === null) return;
            const diff = touchStartX - e.changedTouches[0].clientX;
            if (diff > 45) goTo(index + 1);
            if (diff < -45) goTo(index - 1);
            setTouchStartX(null);
          }}
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.title + index}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: direction * -60, scale: 0.98 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="grid md:grid-cols-12 items-center"
            >
              {/* Photo Stage with gentle Ken Burns motion */}
              <div className="md:col-span-7 bg-maroon-dark/5 flex items-center justify-center p-4 sm:p-6">
                <motion.div
                  initial={{ scale: 1.04 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 4.5, ease: "easeOut" }}
                  className="w-full overflow-hidden rounded-2xl shadow-md bg-champagne/20 flex items-center justify-center"
                >
                  <SafeImage
                    src={current.photo}
                    alt={current.title}
                    label={current.title}
                    fit="contain"
                    className="w-full max-h-[440px] md:max-h-[480px]"
                  />
                </motion.div>
              </div>

              {/* Story Text */}
              <div className="md:col-span-5 p-6 sm:p-8 md:p-10 text-center md:text-left">
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className="inline-block font-sans text-xs uppercase tracking-[0.25em] text-gold-dark mb-2"
                >
                  {current.date}
                </motion.span>
                <motion.h3
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.22 }}
                  className="font-serif italic text-3xl md:text-4xl font-semibold text-maroon-dark mb-4"
                >
                  {current.title}
                </motion.h3>
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.28, duration: 0.5 }}
                  className="w-16 h-px bg-gold/60 mx-auto md:mx-0 mb-4 origin-left"
                />
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="font-sans text-sm md:text-base leading-relaxed text-maroon-dark/80"
                >
                  {current.description}
                </motion.p>

                {/* Controls */}
                <div className="mt-8 flex items-center justify-center md:justify-start gap-3">
                  <button
                    onClick={() => goTo(index - 1)}
                    aria-label="Previous story slide"
                    className="w-10 h-10 rounded-full border border-gold/40 flex items-center justify-center text-maroon-dark hover:bg-champagne/60 transition"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setAutoPlay((p) => !p)}
                    aria-label={autoPlay ? "Pause slideshow" : "Play slideshow"}
                    className="px-4 h-10 rounded-full border border-gold/40 flex items-center gap-2 text-xs font-sans uppercase tracking-wider text-maroon-dark hover:bg-champagne/60 transition"
                  >
                    {autoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span>{autoPlay ? "Pause" : "Play"}</span>
                  </button>
                  <button
                    onClick={() => goTo(index + 1)}
                    aria-label="Next story slide"
                    className="w-10 h-10 rounded-full border border-gold/40 flex items-center justify-center text-maroon-dark hover:bg-champagne/60 transition"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Animated Progress Bar */}
          {autoPlay && (
            <motion.div
              key={`bar-${index}`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: SLIDE_INTERVAL_MS / 1000, ease: "linear" }}
              className="h-1 bg-gradient-to-r from-gold-dark via-gold to-rose origin-left"
            />
          )}
        </div>

        {/* Chapter Dots / Thumbnail Strip */}
        <div className="mt-6 flex items-center justify-center gap-2.5 flex-wrap">
          {stories.map((s, idx) => (
            <button
              key={s.title + idx}
              onClick={() => goTo(idx)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-sans transition-all border ${
                idx === index
                  ? "bg-maroon-dark text-champagne border-maroon-dark shadow-sm"
                  : "bg-white/60 text-maroon-dark/70 border-gold/25 hover:border-gold"
              }`}
            >
              {s.date}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
