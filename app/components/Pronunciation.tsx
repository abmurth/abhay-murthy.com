"use client";

import { useRef, useState } from "react";
import { Volume2 } from "lucide-react";

export default function Pronunciation() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  const play = () => {
    if (!audioRef.current) {
      const audio = new Audio("/pronunciation.mp3");
      audio.onended = () => setPlaying(false);
      audio.onerror = () => setPlaying(false);
      audioRef.current = audio;
    }
    audioRef.current.currentTime = 0;
    audioRef.current
      .play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  };

  return (
    <p className="mt-2 flex items-center gap-1.5 font-mono text-[0.85rem] tracking-wide text-faint">
      /uh&middot;bye/
      <button
        type="button"
        onClick={play}
        aria-label="Hear how Abhay is pronounced"
        className={`transition-colors hover:text-accent ${
          playing ? "text-accent" : ""
        }`}
      >
        <Volume2 size={14} aria-hidden="true" />
      </button>
    </p>
  );
}
