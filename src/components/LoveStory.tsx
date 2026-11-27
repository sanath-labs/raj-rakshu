import { useState } from "react";
import { Heart } from "lucide-react";
import { weddingData } from "../config/weddingData";
import ScrollReveal from "./ScrollReveal";

export default function LoveStory() {
  const [failed, setFailed] = useState<Record<number, boolean>>({});

  return (
    <section id="story" className="py-20 md:py-28 px-6 md:px-8 bg-cream">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal className="text-center mb-16">
          <p className="font-sans text-xs uppercase tracking-[0.25em] text-gold-dark mb-3">
            The Journey
          </p>
          <h2 className="font-serif italic text-4xl md:text-5xl text-maroon-dark">
            Our Love Story
          </h2>
          <div className="w-24 h-px bg-gold/50 mx-auto mt-6" />
        </ScrollReveal>

        <div className="relative">
          {/* Center vertical gold line on desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-gold/30" />

          <div className="space-y-12 md:space-y-16">
            {weddingData.loveStory.map((entry, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div key={entry.title + idx} className="relative md:grid md:grid-cols-2 md:gap-12 items-center">
                  {/* Timeline Dot */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gold border-4 border-cream shadow z-10" />

                  <ScrollReveal
                    direction={isLeft ? "right" : "left"}
                    className={isLeft ? "md:text-right" : "md:col-start-2"}
                  >
                    <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-gold/20 shadow-sm">
                      <div className="rounded-xl overflow-hidden mb-4 aspect-[16/10] bg-champagne/30">
                        {failed[idx] ? (
                          <div className="img-placeholder w-full h-full flex-col gap-1">
                            <Heart className="w-6 h-6 opacity-40" />
                            <span className="text-xs">{entry.title}</span>
                          </div>
                        ) : (
                          <img
                            src={entry.photo}
                            alt={entry.title}
                            loading="lazy"
                            onError={() => setFailed((p) => ({ ...p, [idx]: true }))}
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                      <span className="font-sans text-xs uppercase tracking-widest text-gold-dark">
                        {entry.date}
                      </span>
                      <h3 className="font-serif text-2xl font-semibold text-maroon-dark mt-1 mb-2">
                        {entry.title}
                      </h3>
                      <p className="font-sans text-sm leading-relaxed text-maroon-dark/75">
                        {entry.description}
                      </p>
                    </div>
                  </ScrollReveal>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
