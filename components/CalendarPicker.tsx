"use client";

import { motion } from "framer-motion";
import { format } from "date-fns";
import { CalendarHeart, Clock, HeartHandshake } from "lucide-react";
import { DayPicker } from "react-day-picker";

const timeOptions = [
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
  "21:00"
];

export function CalendarPicker({
  selectedDate,
  selectedTime,
  onDateChange,
  onTimeChange,
  onFinalize
}: {
  selectedDate: Date | undefined;
  selectedTime: string;
  onDateChange: (date: Date | undefined) => void;
  onTimeChange: (time: string) => void;
  onFinalize: () => void;
}) {
  return (
    <div className="w-full max-w-5xl">
      <motion.div
        className="mb-7 text-center"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/45 px-4 py-2 text-sm font-bold text-[#99425c] shadow-lg shadow-pink-200/40 backdrop-blur-xl">
          <CalendarHeart size={18} aria-hidden="true" />
          date diplomacy department
        </div>
        <h2 className="text-balance text-4xl font-black text-[#5c2337] sm:text-6xl">
          Pick our coffee date ☕
        </h2>
        <p className="mt-3 text-base font-semibold text-[#7d4053] sm:text-lg">
          I promise I&apos;ll be on time... probably.
        </p>
      </motion.div>

      <motion.div
        className="grid gap-5 rounded-[2rem] border border-white/70 bg-white/45 p-4 shadow-2xl shadow-pink-300/35 backdrop-blur-2xl sm:p-6 lg:grid-cols-[1.1fr_0.9fr]"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12 }}
      >
        <section
          className="rounded-3xl bg-white/45 p-3 shadow-inner shadow-white/60 sm:p-5"
          aria-label="Choose date"
        >
          <DayPicker
            mode="single"
            selected={selectedDate}
            onSelect={onDateChange}
            disabled={{ before: new Date() }}
            showOutsideDays
            className="coffee-calendar"
          />
        </section>

        <section className="flex min-h-[27rem] flex-col rounded-3xl bg-white/45 p-5 shadow-inner shadow-white/60">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#ff74a8] text-white shadow-lg shadow-pink-300/50">
              <Clock size={22} aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-xl font-black text-[#5c2337]">Time picker</h3>
              <p className="text-sm font-semibold text-[#8f5265]">
                Choose the least suspicious time.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
            {timeOptions.map((time) => {
              const selected = selectedTime === time;
              return (
                <motion.button
                  type="button"
                  key={time}
                  className={`min-h-12 rounded-2xl border px-4 py-3 text-sm font-black outline-none ring-[#ff9ec7] transition focus-visible:ring-4 ${
                    selected
                      ? "border-[#ff4f93] bg-[#ff4f93] text-white shadow-lg shadow-pink-300/50"
                      : "border-white/80 bg-white/55 text-[#743149] hover:bg-white/80"
                  }`}
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onTimeChange(time)}
                >
                  {format(new Date(`2026-01-01T${time}:00`), "h:mm a")}
                </motion.button>
              );
            })}
          </div>

          <div className="mt-auto pt-6">
            <div className="mb-4 rounded-3xl border border-white/70 bg-white/50 p-4 text-center text-sm font-bold text-[#7d4053]">
              {selectedDate ? (
                <>
                  Current plan:{" "}
                  <span className="text-[#d73575]">
                    {format(selectedDate, "EEEE, MMMM d")} at{" "}
                    {format(new Date(`2026-01-01T${selectedTime}:00`), "h:mm a")}
                  </span>
                </>
              ) : (
                "Pick a date so I can pretend to be calm."
              )}
            </div>
            <motion.button
              type="button"
              className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-[#ff4f93] px-7 py-4 text-base font-black text-white shadow-2xl shadow-pink-400/45 outline-none ring-[#ffb0cc] transition hover:bg-[#f33882] disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none focus-visible:ring-4"
              whileHover={selectedDate ? { scale: 1.03, y: -2 } : undefined}
              whileTap={selectedDate ? { scale: 0.97 } : undefined}
              disabled={!selectedDate}
              onClick={onFinalize}
            >
              <HeartHandshake size={20} aria-hidden="true" />
              Finalize Date ❤️
            </motion.button>
          </div>
        </section>
      </motion.div>
    </div>
  );
}
