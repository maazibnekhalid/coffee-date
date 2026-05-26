"use client";

import { motion } from "framer-motion";

const hearts = Array.from({ length: 22 }, (_, index) => ({
  id: index,
  emoji: ["♥", "♡", "💗", "✨", "☕"][index % 5],
  left: `${(index * 41) % 100}%`,
  size: 17 + (index % 5) * 5,
  duration: 8 + (index % 7),
  delay: -(index % 9)
}));

export function FloatingHearts() {
  return (
    <div className="absolute inset-0">
      {hearts.map((heart) => (
        <motion.span
          key={heart.id}
          className="absolute select-none text-[#ff5f9f]/65 drop-shadow-sm"
          style={{ left: heart.left, fontSize: heart.size, bottom: "-10%" }}
          animate={{
            y: ["0vh", "-118vh"],
            x: [0, heart.id % 2 ? 34 : -28, 0],
            rotate: [0, heart.id % 2 ? 18 : -18, 0],
            opacity: [0, 0.85, 0]
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: "easeInOut"
          }}
        >
          {heart.emoji}
        </motion.span>
      ))}
    </div>
  );
}
