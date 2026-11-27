import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Heart, MessageCircle, Check } from "lucide-react";
import { weddingData } from "../config/weddingData";
import ScrollReveal from "./ScrollReveal";

export default function RSVP() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [guests, setGuests] = useState("1");
  const [attending, setAttending] = useState<"yes" | "no" | null>("yes");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!weddingData.rsvp.enabled) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!attending) {
      setError("Please select whether you will be attending.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Hello! Regarding ${weddingData.bride.name} & ${weddingData.groom.name}'s wedding — ${
      name ? `This is ${name}. ` : ""
    }${attending === "no" ? "Regretfully unable to attend." : `Joyfully accepting (${guests} guest${Number(guests) > 1 ? "s" : ""}).`}`
  );

  return (
    <section id="rsvp" className="py-20 md:py-28 px-6 md:px-8 bg-champagne/40">
      <div className="max-w-xl mx-auto">
        <ScrollReveal className="text-center mb-10">
          <p className="font-sans text-xs uppercase tracking-[0.25em] text-gold-dark mb-3">
            Be Our Guest
          </p>
          <h2 className="font-serif italic text-4xl md:text-5xl text-maroon-dark">RSVP</h2>
          <p className="font-serif italic text-lg text-maroon-dark/75 mt-2">
            Kindly let us know if you can make it
          </p>
          <div className="w-24 h-px bg-gold/50 mx-auto mt-5" />
        </ScrollReveal>

        <ScrollReveal>
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-gold/30 shadow-md text-center"
            >
              <div className="w-14 h-14 mx-auto rounded-full bg-champagne flex items-center justify-center text-maroon mb-4">
                <Heart className="w-7 h-7 fill-maroon/20" />
              </div>
              <h3 className="font-serif text-2xl text-maroon-dark mb-2">
                Thank you, {name}!
              </h3>
              <p className="font-sans text-sm text-maroon-dark/75 mb-4">
                Your response has been recorded locally.
              </p>
              <p className="text-xs text-gold-dark/80 mb-6">
                Note: Connect this form to Firebase, Supabase, or your backend API to persist RSVPs.
              </p>
              <a
                href={`https://wa.me/${weddingData.rsvp.whatsappNumber}?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-maroon-dark text-champagne text-sm font-sans hover:bg-maroon transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Also Send on WhatsApp</span>
              </a>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white/75 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-gold/25 shadow-sm space-y-5"
            >
              <div>
                <label className="block font-sans text-xs uppercase tracking-wider text-gold-dark mb-1.5">
                  Guest Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  required
                  className="w-full bg-white/80 border border-gold/25 rounded-xl px-4 py-3 font-sans text-sm focus:border-gold focus:ring-1 focus:ring-gold outline-none"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-sans text-xs uppercase tracking-wider text-gold-dark mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full bg-white/80 border border-gold/25 rounded-xl px-4 py-3 font-sans text-sm focus:border-gold focus:ring-1 focus:ring-gold outline-none"
                  />
                </div>
                <div>
                  <label className="block font-sans text-xs uppercase tracking-wider text-gold-dark mb-1.5">
                    Number of Guests
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full bg-white/80 border border-gold/25 rounded-xl px-4 py-3 font-sans text-sm focus:border-gold focus:ring-1 focus:ring-gold outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-sans text-xs uppercase tracking-wider text-gold-dark mb-2">
                  Will You Attend? *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setAttending("yes")}
                    className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl border text-sm font-sans transition ${
                      attending === "yes"
                        ? "bg-gold/20 border-gold text-maroon-dark font-medium"
                        : "bg-white/60 border-gold/20 text-maroon-dark/70"
                    }`}
                  >
                    {attending === "yes" && <Check className="w-4 h-4 text-gold-dark" />}
                    <span>Joyfully Accept</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttending("no")}
                    className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl border text-sm font-sans transition ${
                      attending === "no"
                        ? "bg-gold/20 border-gold text-maroon-dark font-medium"
                        : "bg-white/60 border-gold/20 text-maroon-dark/70"
                    }`}
                  >
                    {attending === "no" && <Check className="w-4 h-4 text-gold-dark" />}
                    <span>Regretfully Decline</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block font-sans text-xs uppercase tracking-wider text-gold-dark mb-1.5">
                  Personal Message (Optional)
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your blessings or wishes..."
                  className="w-full bg-white/80 border border-gold/25 rounded-xl px-4 py-3 font-sans text-sm focus:border-gold focus:ring-1 focus:ring-gold outline-none resize-none"
                />
              </div>

              {error && <p className="text-sm text-maroon font-sans">{error}</p>}

              <button
                type="submit"
                className="w-full bg-maroon-dark text-champagne rounded-full px-8 py-3.5 font-serif text-lg hover:bg-maroon transition-colors shadow-md"
              >
                Send RSVP
              </button>

              <p className="text-center text-xs text-maroon-dark/55 font-sans">
                RSVP form is ready for Firebase, Supabase, or custom backend integration.
              </p>

              <div className="pt-2 text-center border-t border-gold/15">
                <a
                  href={`https://wa.me/${weddingData.rsvp.whatsappNumber}?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-sans text-gold-dark hover:text-maroon transition pt-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Or reply directly on WhatsApp</span>
                </a>
              </div>
            </form>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}
