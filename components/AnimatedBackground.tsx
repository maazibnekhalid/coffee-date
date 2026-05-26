"use client";

import { motion } from "framer-motion";
import { FloatingHearts } from "@/components/FloatingHearts";

const sparkles = Array.from({ length: 28 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  top: `${(index * 23) % 100}%`,
  delay: (index % 9) * 0.35
}));

export function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      <motion.div
        className="absolute inset-0 bg-[linear-gradient(130deg,#fff2ec,#ffd6e5,#fff9dc,#f8c8dc,#fff2ec)] bg-[length:300%_300%]"
        animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      />
      <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#ff7aaa]/35 blur-3xl" />
      <div className="absolute right-[-5rem] top-1/4 h-96 w-96 rounded-full bg-[#ffd166]/30 blur-3xl" />
      <div className="absolute bottom-[-8rem] left-1/3 h-96 w-96 rounded-full bg-[#ff9ec7]/30 blur-3xl" />
      <FloatingHearts />
      {sparkles.map((sparkle) => (
        <motion.span
          key={sparkle.id}
          className="absolute h-1.5 w-1.5 rounded-full bg-white/85 shadow-[0_0_16px_rgba(255,255,255,0.95)]"
          style={{ left: sparkle.left, top: sparkle.top }}
          animate={{ opacity: [0.2, 1, 0.2], scale: [0.5, 1.4, 0.5] }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            delay: sparkle.delay,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
}
