"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { wedding } from "@/data/wedding";

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          className="fixed inset-0 z-50 grid place-items-center bg-[radial-gradient(circle_at_50%_38%,rgba(255,255,255,.95),transparent_24rem),linear-gradient(145deg,#fffaf4,#f7e6dc)]"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <motion.div
              animate={{ scale: [1, 1.08, 1], opacity: [0.76, 1, 0.76] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="mx-auto mb-5 h-16 w-16 rounded-full border border-champagne/50 bg-milk shadow-glow"
            />
            <p className="font-serif text-5xl leading-none text-ink">{wedding.couple.displayNames}</p>
            <p className="mt-2 text-xs uppercase tracking-[0.32em] text-rosewood/70">
              {wedding.dateText}
            </p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
