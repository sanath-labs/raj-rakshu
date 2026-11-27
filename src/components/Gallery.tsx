import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Eye, X, Image as ImageIcon } from "lucide-react";
import { weddingData } from "../config/weddingData";
import ScrollReveal from "./ScrollReveal";

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const images = weddingData.gallery;

  const close = useCallback(() => setSelectedIndex(null), []);
  const next = useCallback(
    () => setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % images.length)),
    [images.length]
  );
  const prev = useCallback(
    () =>
      setSelectedIndex((prev) =>
        prev === null ? null : (prev - 1 + images.length) % images.length
      ),
    [images.length]
  );

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedIndex, close, next, prev]);

  return (
    <section id="gallery" className="py-20 md:py-28 px-6 md:px-8 bg-cream">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal className="text-center mb-14">
          <p className="font-sans text-xs uppercase tracking-[0.25em] text-gold-dark mb-3">
            Captured Memories
          </p>
          <h2 className="font-serif italic text-4xl md:text-5xl text-maroon-dark">
            Our Moments Together
          </h2>
          <div className="w-24 h-px bg-gold/50 mx-auto mt-6" />
        </ScrollReveal>

        {/* Masonry Columns */}
        <div className="columns-2 md:columns-3 gap-4">
          {images.map((src, idx) => (
            <ScrollReveal key={src + idx} delay={(idx % 3) * 0.1} className="mb-4 break-inside-avoid">
              <div
                onClick={() => setSelectedIndex(idx)}
                className="group relative rounded-xl overflow-hidden border border-gold/20 shadow-sm cursor-pointer bg-champagne/30"
              >
                {failedImages[idx] ? (
                  <div className="img-placeholder aspect-[3/4] flex-col gap-2 p-4 text-center">
                    <ImageIcon className="w-8 h-8 opacity-50" />
                    <span className="text-xs">Photo {idx + 1}</span>
                    <span className="text-[11px] opacity-60">{src}</span>
                  </div>
                ) : (
                  <img
                    src={src}
                    alt={`Pre-wedding moment ${idx + 1}`}
                    loading="lazy"
                    onError={() => setFailedImages((p) => ({ ...p, [idx]: true }))}
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-maroon-dark/0 group-hover:bg-maroon-dark/30 transition-colors flex items-center justify-center">
                  <Eye className="w-7 h-7 text-champagne opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={close}
            onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchStartX === null) return;
              const diff = touchStartX - e.changedTouches[0].clientX;
              if (diff > 50) next();
              if (diff < -50) prev();
              setTouchStartX(null);
            }}
          >
            <button
              onClick={close}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition z-10"
            >
              <X className="w-6 h-6" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous image"
              className="absolute left-3 md:left-6 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition z-10"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <motion.div
              key={selectedIndex}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl max-h-[85vh] flex items-center justify-center"
            >
              {failedImages[selectedIndex] ? (
                <div className="img-placeholder w-80 h-96 rounded-xl flex-col gap-2">
                  <ImageIcon className="w-10 h-10 opacity-50" />
                  <span>Photo {selectedIndex + 1}</span>
                </div>
              ) : (
                <img
                  src={images[selectedIndex]}
                  alt={`Pre-wedding moment ${selectedIndex + 1}`}
                  className="max-h-[85vh] max-w-full rounded-lg object-contain shadow-2xl"
                />
              )}
            </motion.div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next image"
              className="absolute right-3 md:right-6 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition z-10"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <div className="absolute bottom-5 text-white/70 text-sm font-sans">
              {selectedIndex + 1} / {images.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
