
"use client";

import { useEffect, useState } from "react";

export function WelcomeSplash() {
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const alreadyPlayed = sessionStorage.getItem("zunooo-splash-played");

    if (!alreadyPlayed) {
      sessionStorage.setItem("zunooo-splash-played", "true");
      setVisible(true);
    }
  }, []);

  useEffect(() => {
    if (!closing) return;

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 600);

    return () => window.clearTimeout(timer);
  }, [closing]);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-[#F4F6FF] transition-opacity duration-500 ${
        closing ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {/* Welcome Video */}
      <video
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={() => setClosing(true)}
        onError={() => setClosing(true)}
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source
          src="/videos/splashscreen.mp4"
          type="video/mp4"
        />
      </video>

      {/* Skip Intro */}
      <button
        type="button"
        onClick={() => setClosing(true)}
        className="absolute right-6 top-6 z-10 rounded-full border border-white/60 bg-white/20 px-5 py-2.5 text-sm font-semibold text-white shadow-lg backdrop-blur-md transition-all hover:bg-white hover:text-[#922BFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        Skip Intro →
      </button>
    </div>
  );
}
