"use client";

import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { wedding } from "@/data/wedding";

type RemainingTime = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getRemaining() {
  const difference = new Date(wedding.dateIso).getTime() - Date.now();
  const total = Math.max(0, difference);

  return {
    days: Math.floor(total / (1000 * 60 * 60 * 24)),
    hours: Math.floor((total / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((total / (1000 * 60)) % 60),
    seconds: Math.floor((total / 1000) % 60)
  };
}

export function Countdown() {
  const [time, setTime] = useState<RemainingTime | null>(null);
  const items = useMemo(
    () => [
      ["Дни", time?.days],
      ["Часы", time?.hours],
      ["Минуты", time?.minutes],
      ["Секунды", time?.seconds]
    ],
    [time]
  );

  useEffect(() => {
    const updateTime = () => setTime(getRemaining());
    const firstTick = window.setTimeout(updateTime, 0);
    const timer = window.setInterval(updateTime, 1000);

    return () => {
      window.clearTimeout(firstTick);
      window.clearInterval(timer);
    };
  }, []);

  return (
    <section className="section-pad">
      <div className="section-shell">
        <div className="premium-panel overflow-hidden p-5 sm:p-10">
          <div className="relative text-center">
            <p className="section-kicker">Countdown</p>
            <h2 className="section-title">{wedding.copy.countdownTitle}</h2>
            <div className="soft-divider" />
          </div>
          <div className="relative mt-9 grid grid-cols-4 gap-2 sm:gap-4">
            {items.map(([label, value]) => (
              <div
                key={label}
                className="rounded-[22px] border border-champagne/20 bg-white/54 p-3 text-center shadow-[inset_0_1px_0_rgba(255,255,255,.74)] sm:p-5"
              >
                <motion.p
                  key={`${label}-${value ?? "pending"}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28 }}
                  className="font-serif text-3xl leading-none text-rosewood sm:text-6xl"
                >
                  {typeof value === "number" ? String(value).padStart(2, "0") : "--"}
                </motion.p>
                <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-ink/55 sm:text-xs">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
