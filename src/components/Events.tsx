import { Sun, Palette, Music, Heart, Sparkles, Gem, Star, MapPin, Clock, Calendar } from "lucide-react";
import { weddingData, type WeddingEvent } from "../config/weddingData";
import ScrollReveal from "./ScrollReveal";

const iconMap: Record<WeddingEvent["icon"], typeof Heart> = {
  sun: Sun,
  palette: Palette,
  music: Music,
  heart: Heart,
  sparkles: Sparkles,
  gem: Gem,
  star: Star,
};

export default function Events() {
  const enabledEvents = weddingData.events.filter((e) => e.enabled);
  if (!enabledEvents.length) return null;

  return (
    <section id="events" className="py-20 md:py-28 px-6 md:px-8 bg-champagne/30">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal className="text-center mb-14">
          <p className="font-sans text-xs uppercase tracking-[0.25em] text-gold-dark mb-3">
            Schedule
          </p>
          <h2 className="font-serif italic text-4xl md:text-5xl text-maroon-dark">
            Wedding Celebrations
          </h2>
          <div className="w-24 h-px bg-gold/50 mx-auto mt-6" />
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {enabledEvents.map((ev, idx) => {
            const Icon = iconMap[ev.icon] || Heart;
            const dateStr = new Date(ev.date + "T00:00:00").toLocaleDateString("en-IN", {
              weekday: "short",
              day: "numeric",
              month: "long",
              year: "numeric",
            });
            return (
              <ScrollReveal key={ev.name + idx} delay={(idx % 3) * 0.1}>
                <div className="h-full flex flex-col justify-between bg-white/70 backdrop-blur-sm rounded-2xl p-7 border border-gold/25 shadow-sm hover:shadow-md transition-shadow">
                  <div>
                    <div className="w-12 h-12 rounded-full bg-champagne border border-gold/40 flex items-center justify-center text-gold-dark mb-5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-maroon-dark mb-3">
                      {ev.name}
                    </h3>
                    <div className="space-y-1.5 text-sm font-sans text-gold-dark mb-4">
                      <p className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 shrink-0" />
                        <span>{dateStr}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock className="w-4 h-4 shrink-0" />
                        <span>{ev.time}</span>
                      </p>
                    </div>
                    <p className="font-serif font-medium text-maroon-dark">{ev.venue}</p>
                    <p className="font-sans text-xs text-maroon-dark/65 mb-3">{ev.address}</p>
                    <p className="font-sans text-sm text-maroon-dark/75 leading-relaxed">
                      {ev.description}
                    </p>
                  </div>

                  <a
                    href={ev.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-6 text-sm font-sans text-gold-dark underline underline-offset-4 hover:text-maroon transition"
                  >
                    <MapPin className="w-4 h-4" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
