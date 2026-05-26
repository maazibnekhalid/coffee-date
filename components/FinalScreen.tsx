"use client";

import { motion } from "framer-motion";
import { Coffee, Music, Music2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

export function FinalScreen({
  pickupDate,
  pickupTime
}: {
  pickupDate: string;
  pickupTime: string;
}) {
  const [musicOn, setMusicOn] = useState(false);
  const fullText = useMemo(
    () =>
      `I'll pick you up on:\n${pickupDate}\nat:\n${pickupTime} ❤️`,
    [pickupDate, pickupTime]
  );
  const [typed, setTyped] = useState("");

  useEffect(() => {
    setTyped("");
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setTyped(fullText.slice(0, index));
      if (index >= fullText.length) {
        window.clearInterval(timer);
      }
    }, 34);

    return () => window.clearInterval(timer);
  }, [fullText]);

  return (
    <div className="relative w-full max-w-3xl text-center">
      <motion.button
        type="button"
        aria-pressed={musicOn}
        aria-label="Toggle soft music"
        className="absolute right-0 top-0 z-20 flex h-12 w-12 items-center justify-center rounded-full border border-white/70 bg-white/55 text-[#9a3654] shadow-lg shadow-pink-200/50 backdrop-blur-xl outline-none ring-[#ff9ec7] focus-visible:ring-4"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setMusicOn((value) => !value)}
      >
        {musicOn ? <Music2 size={20} /> : <Music size={20} />}
      </motion.button>

      <motion.div
        className="mx-auto mb-7 flex h-24 w-24 items-center justify-center rounded-full bg-[#ff74a8] text-white shadow-2xl shadow-pink-400/45"
        animate={{ y: [0, -10, 0], rotate: [-6, 6, -6] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <Coffee size={46} aria-hidden="true" />
      </motion.div>

      <motion.div
        className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/45 p-7 shadow-2xl shadow-pink-300/35 backdrop-blur-2xl sm:p-12"
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="pointer-events-none absolute inset-x-0 bottom-4 h-16 overflow-hidden">
          <motion.div
            className="absolute bottom-0 left-[-6rem] text-5xl"
            animate={{ x: ["0vw", "90vw"], y: [0, -8, 0, -5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden="true"
          >
            🚗
          </motion.div>
        </div>

        <pre className="min-h-[13rem] whitespace-pre-wrap text-balance font-sans text-3xl font-black leading-tight text-[#5c2337] sm:text-5xl">
          {typed}
          <motion.span
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          >
            |
          </motion.span>
        </pre>

        <motion.p
          className="mt-8 text-xl font-black text-[#d73575] sm:text-2xl"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.1 }}
        >
          Can&apos;t wait for our coffee date ☕❤️
        </motion.p>

        {musicOn && (
          <motion.p
            className="mt-4 rounded-full bg-white/50 px-4 py-2 text-sm font-bold text-[#824158]"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Soft imaginary music is now playing.
          </motion.p>
        )}
      </motion.div>
    </div>
  );
}
