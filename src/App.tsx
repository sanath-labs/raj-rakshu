import { useCallback, useEffect, useRef, useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import OpeningIntro from "./components/intro/OpeningIntro";
import Hero from "./components/Hero";
import BackgroundFX from "./components/BackgroundFX";
import PetalFall from "./components/PetalFall";
import type { PetalMode } from "./components/PetalFall";
import InvitationMessage from "./components/InvitationMessage";
import Countdown from "./components/Countdown";
import LoveStory from "./components/LoveStory";
import Events from "./components/Events";
import Gallery from "./components/Gallery";
import VideoGallery from "./components/VideoGallery";
import Family from "./components/Family";
import Venue from "./components/Venue";
import RSVP from "./components/RSVP";
import FinalWishes from "./components/FinalWishes";
import MusicPlayer from "./components/MusicPlayer";
import { weddingData } from "./config/weddingData";
import type { Phase } from "./types/phase";

const navLinks = [
  { label: "Story", href: "#story" },
  { label: "Events", href: "#events" },
  { label: "Gallery", href: "#gallery" },
  { label: "Venue", href: "#venue" },
  { label: "RSVP", href: "#rsvp" },
];

export default function App() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [settled, setSettled] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const onFinaleStart = useCallback(() => setPhase((p) => (p === "intro" ? "finale" : p)), []);
  const onRevealStart = useCallback(() => setPhase((p) => (p === "site" ? p : "revealing")), []);
  const onRevealDone = useCallback(() => setPhase("site"), []);

  useEffect(() => {
    document.body.style.overflow = phase === "site" ? "" : "hidden";
  }, [phase]);

  useEffect(() => {
    if (phase !== "site") {
      setSettled(false);
      return;
    }
    const id = window.setTimeout(() => setSettled(true), 3000);
    return () => window.clearTimeout(id);
  }, [phase]);

  const siteHidden = phase === "intro" || phase === "finale";
  const petalMode: PetalMode =
    phase === "intro" ? "off" : phase === "site" && settled ? "ambient" : "burst";

  return (
    <MotionConfig reducedMotion="user">
      <BackgroundFX visible={!siteHidden} />

      <motion.div
        className="relative z-10 min-h-screen text-maroon-dark"
        style={{ visibility: siteHidden ? "hidden" : "visible" }}
        initial={false}
        animate={{ opacity: siteHidden ? 0 : 1 }}
        transition={{ duration: 0.9, ease: "easeInOut" }}
        aria-hidden={siteHidden}
      >
        <nav className="sticky top-0 z-20 bg-cream/85 backdrop-blur-md border-b border-gold/20">
          <div className="max-w-6xl mx-auto px-4 md:px-8 h-14 flex items-center justify-between">
            <a
              href="#home"
              className="font-script text-xl sm:text-2xl text-maroon-dark hover:text-gold-dark transition truncate max-w-[140px] sm:max-w-none"
            >
              {weddingData.couple.bride} &amp; {weddingData.couple.groom}
            </a>
            <div className="flex items-center gap-4 md:gap-7 overflow-x-auto text-xs md:text-sm font-sans uppercase tracking-wider">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-maroon-dark/80 hover:text-gold-dark transition whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </nav>

        <main>
          <Hero phase={phase} cardRef={cardRef} />
          <div className="section-divider" />
          <InvitationMessage />
          <div className="section-divider" />
          <Countdown />
          <div className="section-divider" />
          <LoveStory />
          <div className="section-divider" />
          <Events />
          <div className="section-divider" />
          <Gallery />
          <div className="section-divider" />
          <VideoGallery />
          <div className="section-divider" />
          <Family />
          <div className="section-divider" />
          <Venue />
          <div className="section-divider" />
          <RSVP />
        </main>

        <FinalWishes />
        {phase === "site" && <MusicPlayer autoStart />}
      </motion.div>

      {phase !== "site" && (
        <OpeningIntro
          targetRef={cardRef}
          onFinaleStart={onFinaleStart}
          onRevealStart={onRevealStart}
          onRevealDone={onRevealDone}
        />
      )}

      <PetalFall mode={petalMode} />
    </MotionConfig>
  );
}
