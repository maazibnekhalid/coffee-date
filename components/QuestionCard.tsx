"use client";

import { motion } from "framer-motion";
import { Coffee, Heart } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { EscapingButton } from "@/components/EscapingButton";
import { ReactionBubble } from "@/components/ReactionBubble";

export function QuestionCard({ onYes }: { onYes: () => void }) {
  const [reaction, setReaction] = useState("");

  const showReaction = useCallback((nextReaction: string) => {
    setReaction(nextReaction);
    window.setTimeout(() => setReaction(""), 1600);
  }, []);

  useEffect(() => {
    return () => setReaction("");
  }, []);

  return (
    <>
      <ReactionBubble reaction={reaction} />
      <motion.div
        className="relative w-full max-w-xl overflow-hidden rounded-[2rem] border border-white/70 bg-white/45 p-6 text-center shadow-2xl shadow-pink-300/35 backdrop-blur-2xl sm:p-10"
        initial={{ y: 34, opacity: 0, rotateX: 18 }}
        animate={{ y: 0, opacity: 1, rotateX: 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#ff78a8] text-white shadow-xl shadow-pink-400/40"
          animate={{ y: [0, -8, 0], rotate: [-4, 4, -4] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <Coffee size={38} aria-hidden="true" />
        </motion.div>

        <motion.p
          className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#b14665]"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          urgent romantic investigation
        </motion.p>

        <motion.h1
          className="text-balance text-4xl font-black leading-tight text-[#5c2337] sm:text-6xl"
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 180 }}
        >
          Would you go out for coffee with me?
        </motion.h1>

        <p className="mx-auto mt-5 max-w-md text-base font-medium leading-7 text-[#7d4053] sm:text-lg">
          There is only one correct answer, but I respect your right to try the
          wrong one.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <motion.button
            type="button"
            className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-[#ff4f93] px-9 py-4 text-lg font-black text-white shadow-2xl shadow-pink-400/45 outline-none ring-[#ffb0cc] transition hover:bg-[#f33882] focus-visible:ring-4"
            whileHover={{ scale: 1.07, y: -3 }}
            whileTap={{ scale: 0.96 }}
            onClick={onYes}
          >
            Yes
            <Heart
              size={21}
              className="fill-white transition group-hover:rotate-12"
              aria-hidden="true"
            />
          </motion.button>
          <div className="h-14 w-32" aria-hidden="true" />
        </div>
      </motion.div>
      <EscapingButton onEscape={showReaction} />
    </>
  );
}
