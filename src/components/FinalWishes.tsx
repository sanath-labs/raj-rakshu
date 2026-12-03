import { ArrowUp, Phone } from "lucide-react";
import { weddingData } from "../config/weddingData";
import { formatWeddingDate } from "../utils/date";
import ScrollReveal from "./ScrollReveal";
import SafeImage from "./SafeImage";

export default function FinalWishes() {
  const formattedDate = formatWeddingDate(
    weddingData.wedding.dateTime,
    weddingData.wedding.timeZone
  );

  return (
    <footer className="py-20 md:py-28 px-6 md:px-8 bg-maroon-dark text-champagne text-center">
      <ScrollReveal className="max-w-2xl mx-auto">
        <div className="w-36 h-36 mx-auto rounded-full overflow-hidden border-2 border-gold/60 shadow-2xl mb-8 bg-maroon">
          <SafeImage
            src={weddingData.images.coupleMain}
            alt={`${weddingData.couple.groom} & ${weddingData.couple.bride}`}
            label={`${weddingData.couple.groom} & ${weddingData.couple.bride}`}
            position="50% 25%"
            className="w-full h-full"
          />
        </div>

        <p className="font-serif italic text-2xl md:text-3xl leading-relaxed text-champagne/95 mb-6">
          Your presence will make our celebration even more special.
        </p>

        <p className="font-sans text-xs uppercase tracking-[0.25em] text-gold-light/80 mb-2">
          With love
        </p>
        <p className="font-script text-4xl md:text-5xl text-gold-light mb-4">
          {weddingData.couple.groom} &amp; {weddingData.couple.bride}
        </p>
        <p className="font-serif tracking-widest text-sm text-champagne/70 mb-8">
          {formattedDate} &bull; {weddingData.wedding.city}
        </p>

        {weddingData.contacts.length > 0 && (
          <div className="mb-10">
            <p className="font-sans text-xs uppercase tracking-[0.2em] text-gold-light/80 mb-3">
              For Any Information
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {weddingData.contacts.map((num) => (
                <a
                  key={num}
                  href={`tel:${num.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-gold/30 text-sm font-sans text-champagne hover:bg-gold/20 transition"
                >
                  <Phone className="w-3.5 h-3.5 text-gold-light" />
                  <span>{num}</span>
                </a>
              ))}
            </div>
          </div>
        )}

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
