import { useState } from "react";
import { MotionConfig } from "framer-motion";
import VideoIntro from "./components/VideoIntro";
import MusicPlayer from "./components/MusicPlayer";
import Hero from "./components/Hero";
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
import { weddingData } from "./config/weddingData";

type Stage = "video" | "main";

const navLinks = [
  { label: "Story", href: "#story" },
  { label: "Events", href: "#events" },
  { label: "Gallery", href: "#gallery" },
  { label: "Venue", href: "#venue" },
  { label: "RSVP", href: "#rsvp" },
];

export default function App() {
  const [stage, setStage] = useState<Stage>("video");

  return (
    <MotionConfig reducedMotion="user">
      {stage === "video" && <VideoIntro onEnd={() => setStage("main")} />}

      {stage === "main" && (
        <div className="min-h-screen bg-cream text-maroon-dark">
          {/* Sticky Top Navigation */}
          <nav className="sticky top-0 z-20 bg-cream/85 backdrop-blur-md border-b border-gold/20">
            <div className="max-w-6xl mx-auto px-4 md:px-8 h-14 flex items-center justify-between">
              <a
                href="#"
                className="font-script text-xl sm:text-2xl text-maroon-dark hover:text-gold-dark transition truncate max-w-[140px] sm:max-w-none"
              >
                {weddingData.bride.name} &amp; {weddingData.groom.name}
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
            <Hero />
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
          <MusicPlayer autoStart />
        </div>
      )}
    </MotionConfig>
  );
}
