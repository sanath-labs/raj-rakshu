import { useState } from "react";
import { Play, Film } from "lucide-react";
import { weddingData } from "../config/weddingData";
import ScrollReveal from "./ScrollReveal";

export default function VideoGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [thumbFailed, setThumbFailed] = useState<Record<number, boolean>>({});
  const videos = weddingData.videos;

  if (!videos.length) return null;
  const active = videos[activeIndex];

  return (
    <section id="videos" className="py-20 md:py-28 px-6 md:px-8 bg-champagne/30">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal className="text-center mb-12">
          <p className="font-sans text-xs uppercase tracking-[0.25em] text-gold-dark mb-3">
            Cinematic Stories
          </p>
          <h2 className="font-serif italic text-4xl md:text-5xl text-maroon-dark">
            Wedding Films
          </h2>
          <div className="w-24 h-px bg-gold/50 mx-auto mt-6" />
        </ScrollReveal>

        {/* Featured Video Player */}
        <ScrollReveal>
          <div className="rounded-2xl overflow-hidden border border-gold/30 shadow-xl bg-black aspect-video">
            <video
              key={active.src}
              src={active.src}
              poster={active.thumbnail}
              controls
              playsInline
              preload="metadata"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="mt-4 text-center">
            <h3 className="font-serif text-2xl text-maroon-dark">{active.title}</h3>
            <p className="font-sans text-sm text-maroon-dark/70 mt-1">{active.description}</p>
          </div>
        </ScrollReveal>

        {/* Thumbnail Selector */}
        {videos.length > 1 && (
          <div className="mt-8 flex gap-4 overflow-x-auto snap-x pb-2 justify-start md:justify-center">
            {videos.map((v, idx) => (
              <button
                key={v.src + idx}
                onClick={() => setActiveIndex(idx)}
                className={`snap-start shrink-0 w-48 text-left rounded-xl overflow-hidden border transition-all ${
                  idx === activeIndex
                    ? "border-gold ring-2 ring-gold/40 shadow-md"
                    : "border-gold/20 opacity-75 hover:opacity-100"
                }`}
              >
                <div className="relative aspect-video bg-maroon-dark/10">
                  {thumbFailed[idx] ? (
                    <div className="img-placeholder w-full h-full">
                      <Film className="w-6 h-6 opacity-50" />
                    </div>
                  ) : (
                    <img
                      src={v.thumbnail}
                      alt={v.title}
                      onError={() => setThumbFailed((p) => ({ ...p, [idx]: true }))}
                      className="w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                    <div className="w-9 h-9 rounded-full bg-maroon-dark/80 text-champagne flex items-center justify-center">
                      <Play className="w-4 h-4 ml-0.5" />
                    </div>
                  </div>
                </div>
                <div className="p-2.5 bg-white/70">
                  <p className="font-serif text-sm font-semibold text-maroon-dark truncate">
                    {v.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
