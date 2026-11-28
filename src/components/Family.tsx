import { weddingData } from "../config/weddingData";
import ScrollReveal from "./ScrollReveal";
import SafeImage from "./SafeImage";

export default function Family() {
  const sides = [weddingData.family.bride, weddingData.family.groom];

  return (
    <section id="family" className="py-20 md:py-28 px-6 md:px-8 bg-cream">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal className="text-center mb-14">
          <p className="font-sans text-xs uppercase tracking-[0.25em] text-gold-dark mb-3">
            With Blessings
          </p>
          <h2 className="font-serif italic text-4xl md:text-5xl text-maroon-dark">
            Our Families
          </h2>
          <p className="font-serif italic text-lg text-maroon-dark/75 mt-3 max-w-2xl mx-auto">
            {weddingData.family.message}
          </p>
          <div className="w-24 h-px bg-gold/50 mx-auto mt-6" />
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8">
          {sides.map((side, idx) => (
            <ScrollReveal key={side.heading} delay={idx * 0.15}>
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 border border-gold/25 shadow-sm text-center">
                <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border-2 border-gold/40 mb-5 bg-champagne/40">
                  <SafeImage
                    src={weddingData.images.family}
                    alt={side.heading}
                    label={side.heading}
                    className="w-full h-full"
                  />
                </div>
                <p className="font-sans text-xs uppercase tracking-[0.2em] text-gold-dark mb-4">
                  {side.heading}
                </p>
                <div className="space-y-3">
                  <div>
                    <span className="block text-[11px] uppercase tracking-widest text-gold-dark">
                      Father
                    </span>
                    <p className="font-serif text-xl text-maroon-dark">{side.fatherName}</p>
                  </div>
                  <div>
                    <span className="block text-[11px] uppercase tracking-widest text-gold-dark">
                      Mother
                    </span>
                    <p className="font-serif text-xl text-maroon-dark">{side.motherName}</p>
                  </div>
                  <p className="font-serif italic text-sm text-maroon-dark/70 pt-2">
                    {side.note}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
