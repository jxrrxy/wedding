"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowDown, CalendarHeart } from "lucide-react";
import { wedding } from "@/data/wedding";

export function Hero() {
  return (
    <section className="relative isolate min-h-svh overflow-hidden px-4 pb-10 pt-5 sm:pt-8">
      <div className="absolute inset-x-0 top-0 -z-10 h-[62svh] bg-[radial-gradient(circle_at_50%_18%,rgba(255,255,255,0.96),transparent_34rem)]" />
      <div className="floral-corner floral-corner-left -z-10" />
      <div className="floral-corner floral-corner-right -z-10" />
      <div className="section-shell grid min-h-[calc(100svh-56px)] items-center gap-7 md:grid-cols-[0.86fr_1.14fr] md:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 pt-3 text-center md:text-left"
        >
          <p className="section-kicker mb-4">{wedding.copy.eyebrow}</p>
          <h1 className="mx-auto max-w-[9ch] font-serif text-[clamp(3.4rem,15vw,8.7rem)] font-normal leading-[0.78] text-ink md:mx-0 md:text-[clamp(5.8rem,10vw,8.7rem)]">
            {wedding.couple.groom}
            <span className="block py-2 text-[0.38em] italic leading-none text-champagne">&</span>
            {wedding.couple.bride}
          </h1>

          <div className="mx-auto my-6 max-w-sm md:mx-0">
            <div className="gold-line" />
            <div className="flex flex-wrap items-center justify-center gap-2 py-4 text-xs uppercase tracking-[0.14em] text-rosewood sm:text-sm sm:tracking-[0.2em] md:justify-start">
              <CalendarHeart size={18} />
              <span>
                {wedding.dateText} · {wedding.ceremonyTimeText}
              </span>
            </div>
            <div className="gold-line" />
          </div>

          <p className="mx-auto max-w-md text-base leading-7 text-ink/70 md:mx-0">
            {wedding.copy.heroPhrase}
          </p>
          <a
            href="#details"
            className="focus-ring mt-8 inline-flex min-h-14 items-center gap-3 rounded-full bg-ink px-7 text-sm font-medium text-milk shadow-premium transition duration-300 hover:-translate-y-0.5 hover:bg-rosewood"
          >
            {wedding.copy.openButton}
            <ArrowDown size={18} />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
          transition={{
            opacity: { duration: 1.1, delay: 0.15 },
            scale: { duration: 1.1, delay: 0.15 },
            y: { duration: 6, repeat: Infinity, ease: "easeInOut" }
          }}
          className="order-2 mx-auto w-full max-w-[330px] sm:max-w-[410px] md:max-w-[540px]"
        >
          <div className="relative rounded-[34px] bg-gradient-to-br from-white/75 via-milk/70 to-blush/20 p-2 shadow-[0_28px_90px_rgba(111,75,72,0.18)]">
            <div className="absolute -inset-5 -z-10 rounded-[44px] bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,.92),transparent_60%),linear-gradient(145deg,rgba(201,168,106,.24),rgba(232,184,183,.22))] blur-sm" />
            <div className="relative aspect-[3/4] overflow-hidden rounded-[28px] border border-champagne/30 bg-milk">
              <Image
                src={wedding.images.hero}
                alt={wedding.couple.displayNames}
                fill
                priority
                sizes="(max-width: 768px) 92vw, 540px"
                className="object-contain"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/16 via-transparent to-white/12" />
              <motion.div
                animate={{ x: ["-35%", "35%", "-35%"], opacity: [0.12, 0.28, 0.12] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-y-0 left-0 w-1/2 rotate-12 bg-white/30 blur-2xl"
              />
              <motion.div
                animate={{ opacity: [0.28, 0.5, 0.28], scale: [1, 1.04, 1] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-20 top-10 h-44 w-44 rounded-full bg-blush/50 blur-3xl"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
