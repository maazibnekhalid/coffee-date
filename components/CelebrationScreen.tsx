"use client";

import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import { PartyPopper } from "lucide-react";
import { useEffect } from "react";

export function CelebrationScreen({
  onContinue
}: {
  onContinue: () => void;
}) {
  useEffect(() => {
    const duration = 1400;
    const end = Date.now() + duration;

    const timer = window.setInterval(() => {
      confetti({
        particleCount: 38,
        spread: 75,
        startVelocity: 32,
        origin: { x: Math.random(), y: 0.3 },
        colors: ["#ff4f93", "#ffd166", "#ffffff", "#f78fb3", "#cdb4db"]
      });

      if (Date.now() > end) {
        window.clearInterval(timer);
      }
    }, 220);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="w-full max-w-2xl text-center">
      <motion.div
        className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-white/55 text-[#ff4f93] shadow-2xl shadow-pink-300/50 backdrop-blur-xl"
        animate={{ rotate: [0, -12, 12, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <PartyPopper size={46} aria-hidden="true" />
      </motion.div>

      <motion.div
        className="rounded-[2rem] border border-white/70 bg-white/45 p-7 shadow-2xl shadow-pink-300/35 backdrop-blur-2xl sm:p-12"
        initial={{ y: 28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <h2 className="text-balance text-4xl font-black leading-tight text-[#5c2337] sm:text-6xl">
          OMG I can&apos;t believe you agreed.
          <span className="mt-3 block">
            That&apos;s actually really surprising 😭❤️
          </span>
        </h2>
        <motion.button
          type="button"
          className="mt-9 rounded-full bg-[#ff4f93] px-10 py-4 text-lg font-black text-white shadow-2xl shadow-pink-400/45 outline-none ring-[#ffb0cc] transition hover:bg-[#f33882] focus-visible:ring-4"
          whileHover={{ scale: 1.06, y: -3 }}
          whileTap={{ scale: 0.96 }}
          onClick={onContinue}
        >
          Okay ✨
        </motion.button>
      </motion.div>
    </div>
  );
}
