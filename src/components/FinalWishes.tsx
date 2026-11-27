import { useState } from "react";
import { ArrowUp, Heart } from "lucide-react";
import { weddingData } from "../config/weddingData";
import ScrollReveal from "./ScrollReveal";

export default function FinalWishes() {
  const [imgErr, setImgErr] = useState(false);

  const formattedDate = new Date(weddingData.weddingDate).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: weddingData.timeZone,
  });

  return (
    <footer className="py-20 md:py-28 px-6 md:px-8 bg-maroon-dark text-champagne text-center">
      <ScrollReveal className="max-w-2xl mx-auto">
        <div className="w-36 h-36 mx-auto rounded-full overflow-hidden border-2 border-gold/60 shadow-2xl mb-8 bg-maroon">
          {imgErr ? (
            <div className="w-full h-full flex items-center justify-center text-gold-light/60">
              <Heart className="w-10 h-10" />
            </div>
          ) : (
            <img
              src={weddingData.couplePhoto}
              alt={`${weddingData.bride.name} & ${weddingData.groom.name}`}
              onError={() => setImgErr(true)}
              className="w-full h-full object-cover"
            />
          )}
        </div>

        <p className="font-serif italic text-2xl md:text-3xl leading-relaxed text-champagne/95 mb-6">
          {weddingData.finalMessage}
        </p>

        <p className="font-sans text-xs uppercase tracking-[0.25em] text-gold-light/80 mb-2">
          {weddingData.signoff}
        </p>
        <p className="font-script text-4xl md:text-5xl text-gold-light mb-4">
          {weddingData.bride.name} &amp; {weddingData.groom.name}
        </p>
        <p className="font-serif tracking-widest text-sm text-champagne/70 mb-10">
          {formattedDate} &bull; {weddingData.city}
        </p>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gold/50 text-champagne hover:bg-gold/15 transition text-sm font-sans"
        >
          <ArrowUp className="w-4 h-4" />
          <span>Back to Top</span>
        </button>

        <p className="mt-12 text-xs text-champagne/45 font-sans">
          Made with <span className="text-blush">♥</span> for our special day
        </p>
      </ScrollReveal>
    </footer>
  );
}
