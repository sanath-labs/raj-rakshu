import { Navigation } from "lucide-react";
import { weddingData } from "../config/weddingData";
import ScrollReveal from "./ScrollReveal";

export default function Venue() {
  const { venue } = weddingData;
  const query =
    venue.latitude !== undefined && venue.longitude !== undefined
      ? `${venue.latitude},${venue.longitude}`
      : venue.mapsQuery;
  const embedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=15&output=embed`;

  return (
    <section id="venue" className="py-20 md:py-28 px-6 md:px-8 bg-cream">
      <div className="max-w-4xl mx-auto text-center">
        <ScrollReveal>
          <p className="font-sans text-xs uppercase tracking-[0.25em] text-gold-dark mb-3">
            Location
          </p>
          <h2 className="font-serif italic text-4xl md:text-5xl text-maroon-dark mb-4">
            Wedding Venue
          </h2>
          <p className="font-serif text-2xl font-semibold text-maroon-dark">{venue.name}</p>
          <p className="font-sans text-sm md:text-base text-maroon-dark/75 max-w-xl mx-auto mt-2 mb-8">
            {venue.address}
          </p>

          <div className="rounded-2xl overflow-hidden border border-gold/25 shadow-lg aspect-video bg-champagne/30">
            <iframe
              title="Wedding Venue Map"
              src={embedSrc}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
            />
          </div>

          <a
            href={venue.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-8 px-8 py-3.5 rounded-full border border-gold text-maroon-dark font-sans text-sm font-medium hover:bg-champagne/60 transition"
          >
            <Navigation className="w-4 h-4 text-gold-dark" />
            <span>Get Directions</span>
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
