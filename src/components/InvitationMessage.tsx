import { weddingData } from "../config/weddingData";
import ScrollReveal from "./ScrollReveal";
import SafeImage from "./SafeImage";

export default function InvitationMessage() {
  return (
    <section className="relative py-20 md:py-28 px-6 md:px-8 bg-champagne/45 overflow-hidden">
      <SafeImage
        src={weddingData.decorations.floralFrame}
        alt=""
        fit="contain"
        className="absolute inset-0 w-full h-full opacity-10 pointer-events-none"
      />

      <ScrollReveal className="relative z-10 max-w-3xl mx-auto text-center">
        <div className="font-serif text-5xl text-gold/50 leading-none mb-4">&ldquo;</div>
        <div className="space-y-5">
          <p className="font-serif italic text-xl md:text-3xl leading-relaxed text-maroon-dark">
            {weddingData.invitationMessage.text}
          </p>
          <p className="font-serif italic text-lg md:text-2xl leading-relaxed text-maroon-dark/85">
            {weddingData.invitationMessage.blessing}
          </p>
        </div>
        <div className="w-20 h-px bg-gold/50 mx-auto mt-8" />
      </ScrollReveal>
    </section>
  );
}
