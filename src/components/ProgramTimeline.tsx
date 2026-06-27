"use client";

import { motion } from "framer-motion";
import { wedding } from "@/data/wedding";

export function ProgramTimeline() {
  return (
    <section className="section-pad relative">
      <div className="section-shell">
        <div className="mx-auto max-w-2xl text-center">
          <p className="section-kicker">Evening</p>
          <h2 className="section-title">
            {wedding.copy.programTitle}
          </h2>
          <div className="soft-divider" />
        </div>

        <div className="mx-auto mt-12 max-w-3xl">
          {wedding.program.map((item, index) => (
            <motion.article
              key={`${item.time}-${item.title}`}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.62, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-[68px_1fr] gap-4 sm:grid-cols-[96px_1fr]"
            >
              <div className="pt-6 text-right font-serif text-2xl text-rosewood">{item.time}</div>
              <div className="relative border-l border-champagne/35 pb-5 pl-5">
                <div className="absolute -left-[8px] top-8 h-4 w-4 rounded-full border-2 border-milk bg-champagne shadow-glow" />
                <div className="premium-panel p-5 transition duration-300 hover:-translate-y-0.5">
                  <h3 className="relative font-serif text-3xl text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-ink/66">{item.description}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
