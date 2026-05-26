"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { addHours, format, set } from "date-fns";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { CelebrationScreen } from "@/components/CelebrationScreen";
import { FinalScreen } from "@/components/FinalScreen";
import { CalendarPicker } from "@/components/CalendarPicker";
import { QuestionCard } from "@/components/QuestionCard";

type Step = "question" | "celebrate" | "picker" | "final";

export default function Home() {
  const [step, setStep] = useState<Step>("question");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState("19:00");

  const dateTime =
    selectedDate &&
    set(selectedDate, {
      hours: Number(selectedTime.split(":")[0]),
      minutes: Number(selectedTime.split(":")[1]),
      seconds: 0,
      milliseconds: 0
    });

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#fff6f4] text-[#4d2632]">
      <AnimatedBackground />
      <AnimatePresence mode="wait">
        {step === "question" && (
          <Screen keyName="question">
            <QuestionCard onYes={() => setStep("celebrate")} />
          </Screen>
        )}

        {step === "celebrate" && (
          <Screen keyName="celebrate">
            <CelebrationScreen onContinue={() => setStep("picker")} />
          </Screen>
        )}

        {step === "picker" && (
          <Screen keyName="picker">
            <CalendarPicker
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              onDateChange={setSelectedDate}
              onTimeChange={setSelectedTime}
              onFinalize={() => selectedDate && setStep("final")}
            />
          </Screen>
        )}

        {step === "final" && dateTime && (
          <Screen keyName="final">
            <FinalScreen
              pickupDate={format(dateTime, "EEEE, MMMM d")}
              pickupTime={format(addHours(dateTime, -1), "h:mm a")}
            />
          </Screen>
        )}
      </AnimatePresence>
    </main>
  );
}

function Screen({
  children,
  keyName
}: {
  children: React.ReactNode;
  keyName: string;
}) {
  return (
    <motion.section
      key={keyName}
      className="relative z-10 flex min-h-screen items-center justify-center px-4 py-8 sm:px-6"
      initial={{ opacity: 0, scale: 0.96, filter: "blur(14px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, scale: 1.04, filter: "blur(14px)" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.section>
  );
}
