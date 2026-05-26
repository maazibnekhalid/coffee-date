"use client";

import { AnimatePresence, motion } from "framer-motion";

export function ReactionBubble({ reaction }: { reaction: string }) {
  return (
    <AnimatePresence mode="popLayout">
      {reaction && (
        <motion.div
          key={reaction}
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed left-0 right-0 top-8 z-50 mx-auto w-[min(88vw,24rem)] rounded-full border border-white/70 bg-white/55 px-5 py-3 text-center text-sm font-bold text-[#8a2f4d] shadow-2xl shadow-pink-200/60 backdrop-blur-xl sm:text-base"
          initial={{ opacity: 0, y: -18, scale: 0.82 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -14, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 420, damping: 22 }}
        >
          {reaction}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
