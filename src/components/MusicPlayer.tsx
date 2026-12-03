import { useEffect, useRef, useState } from "react";
import { Music, VolumeX } from "lucide-react";
import { weddingData } from "../config/weddingData";
import { resolveAsset } from "../utils/assets";

interface MusicPlayerProps {
  autoStart?: boolean;
}

export default function MusicPlayer({ autoStart = false }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!weddingData.music.enabled) return;
    const audio = new Audio(resolveAsset(weddingData.music.src));
    audio.loop = true;
    audio.volume = weddingData.music.volume ?? 0.5;
    audioRef.current = audio;

    let unlockCleanup: (() => void) | null = null;

    const tryPlay = () => {
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          unlockCleanup?.();
          unlockCleanup = null;
        })
        .catch(() => {
          setIsPlaying(false);
        });
    };

    if (autoStart) {
      tryPlay();
      const onFirstInteract = () => tryPlay();
      window.addEventListener("pointerdown", onFirstInteract, { once: true });
      window.addEventListener("keydown", onFirstInteract, { once: true });
      unlockCleanup = () => {
        window.removeEventListener("pointerdown", onFirstInteract);
        window.removeEventListener("keydown", onFirstInteract);
      };
    }

    return () => {
      unlockCleanup?.();
      audio.pause();
      audioRef.current = null;
    };
  }, [autoStart]);

  if (!weddingData.music.enabled) return null;

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  return (
    <button
      onClick={togglePlay}
      aria-label={isPlaying ? "Pause background music" : "Play background music"}
      title={isPlaying ? "Pause Music" : "Play Music"}
      className="fixed bottom-5 right-5 z-30 flex items-center gap-2.5 px-4 py-3 rounded-full bg-maroon-dark/80 backdrop-blur-md text-champagne border border-gold/40 shadow-xl hover:bg-maroon-dark transition-all"
    >
      {isPlaying ? (
        <>
          <div className="flex items-end gap-0.5 h-4">
            <span className="w-0.5 bg-gold-light rounded-full music-bar" />
            <span className="w-0.5 bg-gold-light rounded-full music-bar" />
            <span className="w-0.5 bg-gold-light rounded-full music-bar" />
            <span className="w-0.5 bg-gold-light rounded-full music-bar" />
          </div>
          <span className="text-xs font-sans tracking-wider uppercase hidden sm:inline">
            Playing
          </span>
        </>
      ) : (
        <>
          {audioRef.current ? (
            <Music className="w-4 h-4 text-gold-light" />
          ) : (
            <VolumeX className="w-4 h-4 text-gold-light" />
          )}
          <span className="text-xs font-sans tracking-wider uppercase hidden sm:inline">
            Music
          </span>
        </>
      )}
    </button>
  );
}
