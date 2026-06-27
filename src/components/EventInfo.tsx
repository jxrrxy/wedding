import { CalendarDays, Clock, MapPin, Sparkles } from "lucide-react";
import { wedding } from "@/data/wedding";

const icons = [CalendarDays, Clock, Sparkles, MapPin, Sparkles];

export function EventInfo() {
  return (
    <section id="details" className="section-pad relative">
      <div className="section-shell">
        <div className="grid gap-8 lg:grid-cols-[0.86fr_1.14fr] lg:items-end">
          <div>
            <p className="section-kicker">Details</p>
            <h2 className="section-title">{wedding.copy.infoTitle}</h2>
          </div>
          <p className="section-copy max-w-xl">
            Присоединяйтесь к нам на свадебную церемонию. Все главное собрано здесь:
            время, место, дресс-код и подтверждение присутствия {wedding.rsvpDeadline}.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {wedding.eventDetails.map((detail, index) => {
            const Icon = icons[index] ?? Sparkles;
            return (
              <article key={detail.label} className="premium-panel overflow-hidden p-5 transition duration-300 hover:-translate-y-1">
                <div className="relative mb-5 grid h-12 w-12 place-items-center rounded-full bg-rosewood text-milk shadow-glow">
                  <Icon size={20} />
                </div>
                <p className="relative text-xs uppercase tracking-[0.24em] text-champagne">{detail.label}</p>
                <h3 className="relative mt-2 font-serif text-[1.9rem] leading-tight text-ink">{detail.value}</h3>
                <p className="mt-2 text-sm leading-6 text-ink/62">{detail.helper}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
