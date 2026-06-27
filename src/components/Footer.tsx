import { Heart } from "lucide-react";
import { wedding } from "@/data/wedding";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-champagne/20 py-12">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-champagne/70 to-transparent" />
      <div className="section-shell flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <div>
          <p className="font-serif text-4xl leading-none text-ink">{wedding.couple.displayNames}</p>
          <p className="mt-1 text-sm text-ink/58">{wedding.dateText}</p>
        </div>
        <p className="inline-flex items-center gap-2 rounded-full border border-champagne/25 bg-milk/70 px-4 py-2 text-sm text-rosewood">
          <Heart size={16} />
          С любовью, молодожены
        </p>
      </div>
    </footer>
  );
}
