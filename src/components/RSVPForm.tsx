"use client";

import { Check, Clock3, Heart, Loader2, X } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { wedding } from "@/data/wedding";
import { findGuestById, getGuestFromUrl } from "@/lib/guests";
import { submitRSVP } from "@/lib/googleSheets";
import type { GuestStatus } from "@/types";

type RSVPFormProps = {
  initialGuestId?: string;
};

const statusOptions: Array<{
  value: GuestStatus;
  label: string;
  icon: typeof Check;
}> = [
  { value: "coming", label: "Приду", icon: Check },
  { value: "not-coming", label: "Не смогу присутствовать", icon: X },
  { value: "remind", label: "Напомнить ближе к дате", icon: Clock3 }
];

const successText = {
  created: "Спасибо, ваш ответ сохранен",
  updated: "Спасибо, ваш ответ обновлен"
} as const;

export function RSVPForm({ initialGuestId }: RSVPFormProps) {
  const matchedGuest = useMemo(
    () => (initialGuestId ? findGuestById(initialGuestId) : getGuestFromUrl()),
    [initialGuestId]
  );

  const [fullName, setFullName] = useState(matchedGuest?.fullName ?? "");
  const [phone, setPhone] = useState(matchedGuest?.phone ?? "");
  const [status, setStatus] = useState<GuestStatus>("coming");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName) {
      setError("Введите имя гостя");
      return;
    }

    if (!trimmedPhone) {
      setError("Введите номер телефона");
      return;
    }

    if (!status) {
      setError("Выберите статус ответа");
      return;
    }

    setIsSubmitting(true);
    setError("");
    setMessage("");

    const result = await submitRSVP({
      fullName: trimmedName,
      phone: trimmedPhone,
      status,
      guestId: matchedGuest?.id ?? "",
      responseDate: new Date().toLocaleString("ru-RU"),
      sourceUrl: window.location.href
    });

    setIsSubmitting(false);

    if (!result.ok) {
      setError(result.error ?? "Не удалось сохранить ответ");
      return;
    }

    setMessage(successText[result.action ?? "created"]);
  }

  return (
    <section className="section-pad relative overflow-hidden pb-24 sm:pb-32">
      <div className="floral-corner floral-corner-left opacity-35" />
      <div className="section-shell grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
        <div>
          <p className="section-kicker">RSVP</p>
          <h2 className="section-title">{wedding.copy.rsvpTitle}</h2>
          <p className="section-copy mt-5 max-w-lg">{wedding.copy.rsvpText}</p>
          {matchedGuest ? (
            <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-champagne/30 bg-milk/80 px-4 py-2 text-sm text-rosewood shadow-[0_12px_40px_rgba(111,75,72,0.08)]">
              <Heart size={16} />
              {matchedGuest.fullName}, будем рады видеть вас на нашей свадьбе
            </div>
          ) : null}
        </div>

        <form onSubmit={handleSubmit} className="premium-panel overflow-hidden p-5 sm:p-8">
          <div className="relative mb-7 flex items-center gap-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-rosewood text-milk shadow-glow">
              <Heart size={19} />
            </div>
            <div>
              <p className="font-serif text-3xl leading-none text-ink">Ваш ответ</p>
              <p className="mt-1 text-sm text-ink/58">Это займет меньше минуты</p>
            </div>
          </div>

          <label className="relative block">
            <span className="text-xs uppercase tracking-[0.22em] text-champagne">Имя гостя</span>
            <input
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              required
              className="focus-ring mt-2 h-14 w-full rounded-[18px] border border-champagne/25 bg-white/72 px-4 text-base text-ink outline-none transition focus:border-rosewood/50 focus:bg-white"
              placeholder="Введите имя"
            />
          </label>

          <label className="relative mt-5 block">
            <span className="text-xs uppercase tracking-[0.22em] text-champagne">Номер телефона</span>
            <input
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              required
              className="focus-ring mt-2 h-14 w-full rounded-[18px] border border-champagne/25 bg-white/72 px-4 text-base text-ink outline-none transition focus:border-rosewood/50 focus:bg-white"
              inputMode="tel"
              placeholder="+7 777 000 00 00"
            />
          </label>

          <div className="relative mt-6">
            <p className="text-xs uppercase tracking-[0.22em] text-champagne">Статус ответа</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {statusOptions.map((option) => {
                const Icon = option.icon;
                const active = status === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setStatus(option.value)}
                    className={`focus-ring min-h-14 rounded-full border px-4 text-sm font-medium transition duration-300 ${
                      active
                        ? "border-rosewood bg-rosewood text-milk shadow-premium"
                        : "border-champagne/25 bg-white/68 text-ink hover:-translate-y-0.5 hover:border-rosewood/45 hover:bg-white"
                    }`}
                  >
                    <span className="inline-flex items-center justify-center gap-2">
                      <Icon size={17} />
                      {option.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="focus-ring relative mt-8 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-ink px-6 text-sm font-medium text-milk shadow-premium transition duration-300 hover:-translate-y-0.5 hover:bg-rosewood disabled:cursor-wait disabled:opacity-70"
          >
            {isSubmitting ? <Loader2 className="animate-spin" size={18} /> : <Heart size={18} />}
            {isSubmitting ? "Сохраняем..." : "Отправить ответ"}
          </button>

          {message ? (
            <p className="relative mt-5 rounded-[18px] border border-sage/30 bg-sage/10 px-4 py-3 text-sm leading-6 text-ink">
              {message}
            </p>
          ) : null}
          {error ? (
            <p className="relative mt-5 rounded-[18px] border border-rosewood/30 bg-rosewood/10 px-4 py-3 text-sm leading-6 text-rosewood">
              {error}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
