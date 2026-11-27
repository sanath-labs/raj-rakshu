import { useState } from "react";
import { weddingData } from "../config/weddingData";
import ScrollReveal from "./ScrollReveal";

export default function InvitationMessage() {
  const [bgError, setBgError] = useState(false);

  return (
    <section className="relative py-20 md:py-28 px-6 md:px-8 bg-champagne/45 overflow-hidden">
      {!bgError && (
        <img
          src={weddingData.decorations.floralFrame}
          alt=""
          aria-hidden="true"
          onError={() => setBgError(true)}
          className="absolute inset-0 w-full h-full object-contain opacity-10 pointer-events-none"
        />
      )}

      <ScrollReveal className="relative z-10 max-w-3xl mx-auto text-center">
        <div className="font-serif text-5xl text-gold/50 leading-none mb-4">&ldquo;</div>
        <div className="space-y-5">
          {weddingData.invitationMessage.map((line, idx) => (
            <p
              key={idx}
              className="font-serif italic text-xl md:text-3xl leading-relaxed text-maroon-dark"
            >
              {line}
            </p>
          ))}
        </div>
        <div className="w-20 h-px bg-gold/50 mx-auto mt-8" />
      </ScrollReveal>
    </section>
  );
}
