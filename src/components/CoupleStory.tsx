"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { wedding } from "@/data/wedding";

export function CoupleStory() {
  return (
    <section className="section-pad relative overflow-hidden">
      <div className="floral-corner floral-corner-right opacity-30" />
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="section-kicker">Childhood</p>
          <h2 className="section-title">{wedding.copy.storyTitle}</h2>
          <div className="soft-divider" />
          <p className="section-copy mt-6">{wedding.copy.storyText}</p>
        </motion.div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:gap-8">
          {wedding.storyPhotos.map((photo, index) => (
            <motion.figure
              key={photo.title}
              initial={{ opacity: 0, y: 28, rotate: index === 0 ? -1.2 : 1.2 }}
              whileInView={{ opacity: 1, y: 0, rotate: index === 0 ? -1.2 : 1.2 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, delay: index * 0.1 }}
              className="premium-panel overflow-hidden p-3 transition duration-300 hover:-translate-y-1 hover:shadow-[0_34px_100px_rgba(111,75,72,0.17)]"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-milk">
                <Image
                  src={photo.image}
                  alt={photo.title}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 92vw, 520px"
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/22 via-transparent to-white/10" />
              </div>
              <figcaption className="relative px-3 pb-3 pt-5">
                <h3 className="font-serif text-3xl text-ink">{photo.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink/65">{photo.caption}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
