"use client";

import { motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";

const reactions = [
  "Nice try 😭",
  "You can't escape destiny ✨",
  "That's illegal",
  "Be serious for a second",
  "The universe says yes",
  "Absolutely not, bestie",
  "Coffee law says no to no",
  "Your cursor has been rejected"
];

type Position = {
  x: number;
  y: number;
};

export function EscapingButton({
  onEscape
}: {
  onEscape: (reaction: string) => void;
}) {
  const [position, setPosition] = useState<Position>({ x: 0, y: 0 });
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const x = Math.min(window.innerWidth - 140, Math.max(18, window.innerWidth / 2 + 28));
    const y = Math.min(window.innerHeight - 86, Math.max(18, window.innerHeight / 2 + 118));
    setPosition({ x, y });
  }, []);

  const move = useCallback(() => {
    if (typeof window === "undefined") return;

    const buttonWidth = 112;
    const buttonHeight = 56;
    const padding = 18;
    const maxX = Math.max(window.innerWidth - buttonWidth - padding, padding);
    const maxY = Math.max(window.innerHeight - buttonHeight - padding, padding);

    const x = Math.round(padding + Math.random() * (maxX - padding));
    const y = Math.round(padding + Math.random() * (maxY - padding));
    const reaction = reactions[Math.floor(Math.random() * reactions.length)];

    setPosition({ x, y });
    setRotation((value) => value + (Math.random() > 0.5 ? 28 : -28));
    onEscape(reaction);
  }, [onEscape]);

  useEffect(() => {
    const shouldEscape = (event: PointerEvent) => {
      const dx = event.clientX - position.x;
      const dy = event.clientY - position.y;
      const distance = Math.hypot(dx, dy);

      if (distance < 108) {
        move();
      }
    };

    window.addEventListener("pointermove", shouldEscape);
    window.addEventListener("pointerdown", shouldEscape);
    return () => {
      window.removeEventListener("pointermove", shouldEscape);
      window.removeEventListener("pointerdown", shouldEscape);
    };
  }, [move, position]);

  return (
    <motion.button
      type="button"
      aria-label="No, but this button keeps running away"
      className="fixed z-40 rounded-full border border-white/70 bg-white/60 px-7 py-4 text-base font-black text-[#92324f] shadow-xl shadow-pink-300/40 backdrop-blur-xl outline-none ring-[#ff74a8] transition hover:shadow-pink-300 focus-visible:ring-4"
      style={{ left: 0, top: 0 }}
      initial={false}
      animate={{ x: position.x, y: position.y, rotate: rotation }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: "spring", stiffness: 520, damping: 24 }}
      onPointerEnter={move}
      onPointerDown={(event) => {
        event.preventDefault();
        move();
      }}
      onFocus={move}
    >
      No 😢
    </motion.button>
  );
}
