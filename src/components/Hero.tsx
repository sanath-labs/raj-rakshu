import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { weddingData } from "../config/weddingData";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.25,
      delayChildren: 0.4,
    },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: "easeOut" },
  },
};

export default function Hero() {
  const [imgFailed, setImgFailed] = useState(false);

  const formattedDate = useMemo(() => {
    try {
      const d = new Date(weddingData.weddingDate);
      return d.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: weddingData.timeZone || undefined,
      });
    } catch {
      return weddingData.weddingDate;
    }
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image (hidden element to detect load errors) */}
      {weddingData.hero.backgroundImage && !imgFailed && (
        <img
          src={weddingData.hero.backgroundImage}
          alt=""
          onError={() => setImgFailed(true)}
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
        />
      )}

      {/* Fallback gradient when image is missing or fails */}
      {(!weddingData.hero.backgroundImage || imgFailed) && (
        <div className="absolute inset-0 bg-gradient-to-br from-maroon-dark via-[#5e1a2a] to-[#2d0d14]" />
      )}

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-maroon-dark/90 via-maroon-dark/50 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-maroon-dark/60 via-transparent to-maroon-dark/80" />

      {/* Content */}
      <motion.div
        className="relative z-10 text-center px-6 md:px-8 max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Announcement */}
        {weddingData.hero.announcement && (
          <motion.p
            variants={childVariants}
            className="font-serif italic text-champagne text-lg md:text-2xl tracking-wide mb-6"
          >
            {weddingData.hero.announcement}
          </motion.p>
        )}

        {/* Decorative line */}
        <motion.div
          variants={childVariants}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <span className="block w-16 md:w-24 h-px bg-gradient-to-r from-transparent to-gold-dark/60" />
          <span className="block w-2 h-2 rotate-45 border border-gold-dark/60" />
          <span className="block w-16 md:w-24 h-px bg-gradient-to-l from-transparent to-gold-dark/60" />
        </motion.div>

        {/* Names */}
        <motion.div variants={childVariants} className="mb-4">
          <h1 className="font-script text-champagne text-6xl md:text-8xl leading-tight drop-shadow-lg">
            {weddingData.bride.name}
          </h1>
        </motion.div>

        <motion.div variants={childVariants} className="mb-4">
          <span className="font-serif text-gold-dark text-3xl md:text-5xl italic">&amp;</span>
        </motion.div>

        <motion.div variants={childVariants} className="mb-8">
          <h1 className="font-script text-champagne text-6xl md:text-8xl leading-tight drop-shadow-lg">
            {weddingData.groom.name}
          </h1>
        </motion.div>

        {/* Decorative line */}
        <motion.div
          variants={childVariants}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <span className="block w-16 md:w-24 h-px bg-gradient-to-r from-transparent to-gold-dark/60" />
          <span className="block w-2 h-2 rotate-45 border border-gold-dark/60" />
          <span className="block w-16 md:w-24 h-px bg-gradient-to-l from-transparent to-gold-dark/60" />
        </motion.div>

        {/* Subtitle */}
        {weddingData.hero.subtitle && (
          <motion.p
            variants={childVariants}
            className="font-serif italic text-champagne/80 text-base md:text-xl tracking-wide mb-6"
          >
            {weddingData.hero.subtitle}
          </motion.p>
        )}

        {/* Wedding date */}
        <motion.p
          variants={childVariants}
          className="font-serif tracking-widest text-gold-light text-sm md:text-base uppercase"
        >
          {formattedDate}
        </motion.p>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 cursor-pointer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        onClick={() =>
          window.scrollTo({ top: window.innerHeight, behavior: "smooth" })
        }
      >
        <span className="font-sans text-champagne/60 text-xs tracking-widest uppercase">
          Scroll Down
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-6 h-6 text-champagne/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
