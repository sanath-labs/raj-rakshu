import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { weddingData } from "../config/weddingData";

interface OpeningDoorsProps {
  onOpen: () => void;
}

export default function OpeningDoors({ onOpen }: OpeningDoorsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);

  const petals = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${(i * 19 + 5) % 95}%`,
        delay: `${(i * 0.7) % 6}s`,
        duration: `${7 + (i % 5)}s`,
        size: 8 + (i % 4) * 3,
      })),
    []
  );

  const handleTap = () => {
    if (isOpen) return;
    setIsOpen(true);
    setTimeout(() => setFadingOut(true), 1300);
    setTimeout(() => onOpen(), 1900);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: fadingOut ? 0 : 1 }}
      transition={{ duration: 0.6 }}
      onClick={handleTap}
      className="fixed inset-0 z-50 bg-maroon-dark overflow-hidden cursor-pointer select-none perspective-door"
      role="button"
      tabIndex={0}
      aria-label="Tap to Open Our Wedding Invitation"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") handleTap();
      }}
    >
      {/* Floating petals / golden particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
        {petals.map((p) => (
          <span
            key={p.id}
            className="absolute rounded-full bg-gold-light/40 blur-[0.5px]"
            style={{
              left: p.left,
              width: p.size,
              height: p.size * 1.3,
              borderRadius: "60% 40% 70% 30%",
              animation: `petal-fall ${p.duration} linear ${p.delay} infinite`,
            }}
          />
        ))}
      </div>

      {/* Left & Right 3D Doors */}
      <div className="relative w-full h-full flex">
        {/* Left Door */}
        <div
          className={`door-panel left w-1/2 h-full relative flex items-center justify-end pr-4 md:pr-10 border-r border-gold/40 ${
            isOpen ? "open" : ""
          }`}
          style={{
            background:
              "radial-gradient(circle at 30% 40%, #5c1e2e 0%, #3a121c 70%, #240a11 100%)",
            boxShadow: "inset -15px 0 40px rgba(0,0,0,0.45)",
          }}
        >
          {/* Ornate inner frame */}
          <div className="absolute inset-4 md:inset-8 border border-gold/35 pointer-events-none">
            <div className="absolute inset-1.5 border border-gold/20" />
            <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-gold/60" />
            <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-gold/60" />
          </div>

          <div className="relative z-10 text-right">
            <p className="font-script text-4xl sm:text-5xl md:text-7xl text-champagne drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
              {weddingData.bride.name}
            </p>
          </div>
          {/* Door handle */}
          <div className="w-2.5 h-16 md:h-20 rounded-full bg-gradient-to-b from-gold-light via-gold to-gold-dark mr-2 md:mr-3 shadow-lg" />
        </div>

        {/* Right Door */}
        <div
          className={`door-panel right w-1/2 h-full relative flex items-center justify-start pl-4 md:pl-10 border-l border-gold/40 ${
            isOpen ? "open" : ""
          }`}
          style={{
            background:
              "radial-gradient(circle at 70% 40%, #5c1e2e 0%, #3a121c 70%, #240a11 100%)",
            boxShadow: "inset 15px 0 40px rgba(0,0,0,0.45)",
          }}
        >
          {/* Ornate inner frame */}
          <div className="absolute inset-4 md:inset-8 border border-gold/35 pointer-events-none">
            <div className="absolute inset-1.5 border border-gold/20" />
            <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-gold/60" />
            <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-gold/60" />
          </div>

          {/* Door handle */}
          <div className="w-2.5 h-16 md:h-20 rounded-full bg-gradient-to-b from-gold-light via-gold to-gold-dark ml-2 md:ml-3 shadow-lg" />
          <div className="relative z-10 text-left">
            <p className="font-script text-4xl sm:text-5xl md:text-7xl text-champagne drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
              {weddingData.groom.name}
            </p>
          </div>
        </div>
      </div>

      {/* Center Ampersand & Tap Prompt */}
      {!isOpen && (
        <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center z-30">
          <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-maroon-dark/90 border border-gold/70 flex items-center justify-center shadow-2xl mb-40 md:mb-48">
            <span className="font-serif italic text-2xl md:text-3xl text-gold-light">&amp;</span>
          </div>
          <div className="relative flex items-center justify-center">
            <span className="absolute inset-0 rounded-full border border-gold-light/70 animate-pulse-soft" />
            <div className="px-7 py-3.5 rounded-full bg-maroon-dark/80 backdrop-blur-md border border-gold/70 shadow-2xl">
              <span className="font-serif italic text-base md:text-lg tracking-wide text-champagne">
                Tap to Open Our Wedding Invitation
              </span>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
