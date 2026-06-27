"use client";

import { motion } from "framer-motion";

const petals = Array.from({ length: 18 }, (_, index) => ({
  id: index,
  left: `${(index * 17) % 100}%`,
  delay: (index % 6) * 0.7,
  duration: 10 + (index % 5),
  size: 8 + (index % 4) * 3
}));

export function FloatingPetals() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
      {petals.map((petal) => (
        <motion.span
          key={petal.id}
          initial={{ y: "-10vh", x: 0, rotate: 0, opacity: 0 }}
          animate={{ y: "110vh", x: [0, 32, -18, 20], rotate: 260, opacity: [0, 0.8, 0.5, 0] }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-0 block rounded-full bg-blush/60 shadow-glow"
          style={{
            left: petal.left,
            width: petal.size,
            height: petal.size * 1.45,
            borderRadius: "70% 30% 70% 30%"
          }}
        />
      ))}
    </div>
  );
}
