import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { weddingData } from "../config/weddingData";

interface VideoIntroProps {
  onEnd: () => void;
}

export default function VideoIntro({ onEnd }: VideoIntroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [fading, setFading] = useState(false);

  const handleOpen = async () => {
    if (started) return;
    setStarted(true);
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = 0;
    video.muted = false;
    try {
      await video.play();
      setIsMuted(false);
    } catch {
      video.muted = true;
      setIsMuted(true);
      try {
        await video.play();
      } catch {
        // Fallback if playback fails
      }
    }
  };

  const finish = () => {
    if (fading) return;
    setFading(true);
    setTimeout(onEnd, 550);
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const handleSkip = () => {
    const video = videoRef.current;
    if (video) video.pause();
    finish();
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: fading ? 0 : 1 }}
      transition={{ duration: 0.55 }}
      className="fixed inset-0 z-40 bg-[#2a1218] flex items-center justify-center overflow-hidden"
    >
      {/* Blurred poster backdrop for wide screens */}
      <div
        className="absolute inset-0 bg-cover bg-center blur-[38px] brightness-50 saturate-110 scale-125"
        style={{ backgroundImage: `url(${weddingData.opening.poster})` }}
        aria-hidden="true"
      />

      {/* Centered 9:16 stage */}
      <div className="relative h-[100dvh] w-full max-w-[calc(100dvh*9/16)] bg-black overflow-hidden shadow-2xl">
        <video
          ref={videoRef}
          src={weddingData.opening.video}
          poster={weddingData.opening.poster}
          playsInline
          preload="auto"
          onEnded={finish}
          className="w-full h-full object-cover"
        />

        {/* Original "Tap to open" gate over poster */}
        {!started && (
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              onClick={handleOpen}
              aria-label="Tap to open the invitation"
              style={{ top: "57%" }}
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 grid place-items-center px-8 py-3 rounded-full bg-[#34161e]/65 border border-[#f0d08c]/85 backdrop-blur-md shadow-2xl active:scale-95 transition-transform"
            >
              <span className="absolute -inset-px rounded-full border border-[#f0d08c]/90 animate-pulse-soft pointer-events-none" />
              <span className="font-serif italic font-semibold text-2xl sm:text-3xl tracking-wide text-[#fff3d6] whitespace-nowrap">
                Tap to open
              </span>
            </button>
          </div>
        )}

        {/* Top Controls while video plays */}
        {started && (
          <div className="absolute top-[max(1rem,env(safe-area-inset-top))] left-4 right-4 flex items-center justify-between z-10">
            <button
              onClick={toggleMute}
              aria-label={isMuted ? "Turn sound on" : "Turn sound off"}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#281016]/55 backdrop-blur-md text-[#fff3d6] text-sm border border-[#f0d08c]/30 hover:bg-[#281016]/75 transition"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              <span>{isMuted ? "Sound off" : "Sound on"}</span>
            </button>

            <button
              onClick={handleSkip}
              className="px-5 py-2 rounded-full bg-[#281016]/55 backdrop-blur-md text-[#fff3d6] text-sm border border-[#f0d08c]/30 hover:bg-[#281016]/75 transition"
            >
              Skip
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
