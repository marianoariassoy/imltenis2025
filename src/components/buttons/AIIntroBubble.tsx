"use client";
import { useEffect, useState } from "react";
import { Arcade } from "@/lib/icons";

export default function AIIntroBubble() {
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowText(true);
    }, 800);

    const hide = setTimeout(() => {
      setShowText(false);
    }, 6000);

    return () => {
      clearTimeout(timer);
      clearTimeout(hide);
    };
  }, []);

  return (
    <div className="fixed bottom-40 right-4 flex items-center gap-2 z-40">
      <div
        className={`
          transition-all duration-700 
          overflow-hidden 
          ${showText ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}

        `}
      >
        <div
          className="flex flex-col
          rounded-xl
          bg-background
          px-5
          py-3
          text-sm shadow-lg
        "
        >
          <span className="text-medium">¡Jugá con IML Arcade! 🎮</span>
        </div>
      </div>

      <a
        href="https://arcade.imltenis.com.ar"
        target="_blank"
        rel="noreferrer"
        className="shrink-0 relative w-13 h-13
          rounded-full
          bg-background
          flex
          items-center
          justify-center
          shadow-lg hover:scale-105 transition-all"
      >
        <div className="absolute inset-0 rounded-full" />
        <Arcade />
      </a>
    </div>
  );
}
