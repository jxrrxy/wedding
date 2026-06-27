import { MapPinned, Navigation } from "lucide-react";
import { wedding } from "@/data/wedding";

export function MapSection() {
  const locationLine =
    wedding.venue.address === wedding.venue.name
      ? wedding.venue.name
      : `${wedding.venue.name}, ${wedding.venue.address}`;

  return (
    <section className="section-pad relative overflow-hidden">
      <div className="section-shell grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <p className="section-kicker">Location</p>
          <h2 className="section-title">{wedding.copy.mapTitle}</h2>
          <p className="section-copy mt-5 max-w-lg">
            {locationLine}
          </p>
          <a
            href={wedding.venue.mapRouteUrl}
            target="_blank"
            rel="noreferrer"
            className="focus-ring mt-7 inline-flex min-h-14 items-center gap-3 rounded-full bg-rosewood px-7 text-sm font-medium text-milk shadow-premium transition duration-300 hover:-translate-y-0.5 hover:bg-ink"
          >
            <Navigation size={18} />
            Построить маршрут
          </a>
        </div>

        <div className="premium-panel relative min-h-[320px] overflow-hidden p-3 sm:p-5">
          {wedding.venue.mapEmbedUrl ? (
            <iframe
              src={wedding.venue.mapEmbedUrl}
              title={wedding.venue.name}
              className="h-[330px] w-full rounded-[22px] border-0"
              loading="lazy"
            />
          ) : (
            <div className="relative grid h-[330px] place-items-center overflow-hidden rounded-[22px] bg-[linear-gradient(135deg,#fffaf4,#f5dfd4)]">
              <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(158,92,98,.18)_1px,transparent_1px),linear-gradient(90deg,rgba(158,92,98,.18)_1px,transparent_1px)] [background-size:42px_42px]" />
              <div className="relative px-5 text-center">
                <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-ink text-milk shadow-premium">
                  <MapPinned size={26} />
                </div>
                <p className="font-serif text-3xl text-ink">{wedding.venue.name}</p>
                <p className="mt-2 text-sm text-ink/62">
                  {wedding.dateText} · прием в {wedding.receptionTimeText}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
