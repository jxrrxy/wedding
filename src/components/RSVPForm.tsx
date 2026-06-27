"use client";

import { Check, Clock3, Heart, Loader2, X } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import { wedding } from "@/data/wedding";
import {
  getGoogleSheetsConfigError,
  getGuestById,
  hasGoogleSheetsConfig,
  submitRSVP
} from "@/lib/googleSheets";
import type { Guest, RSVPStatus } from "@/types";

type RSVPFormProps = {
  initialGuestId?: string;
};

const rsvpStatuses: RSVPStatus[] = ["Приду", "Не смогу присутствовать", "Напомнить ближе к дате"];

const statusOptions: Array<{
  value: RSVPStatus;
  label: string;
  icon: typeof Check;
}> = [
  { value: "Приду", label: "Приду", icon: Check },
  { value: "Не смогу присутствовать", label: "Не смогу присутствовать", icon: X },
  { value: "Напомнить ближе к дате", label: "Напомнить ближе к дате", icon: Clock3 }
];

const successMessages: Record<RSVPStatus, string> = {
  "Приду": "Спасибо, ваш ответ сохранен. Будем рады видеть вас!",
  "Не смогу присутствовать": "Спасибо, ваш ответ сохранен.",
  "Напомнить ближе к дате": "Спасибо, мы напомним вам ближе к дате."
};

function getGuestIdFromUrl(initialGuestId?: string): string {
  const serverGuestId = initialGuestId?.trim();

  if (serverGuestId) {
    return serverGuestId;
  }

  if (typeof window === "undefined") {
    return "";
  }

  return new URLSearchParams(window.location.search).get("guest")?.trim() ?? "";
}

function isRSVPStatus(value?: string): value is RSVPStatus {
  return rsvpStatuses.includes(value as RSVPStatus);
}

export function RSVPForm({ initialGuestId }: RSVPFormProps) {
  const isGoogleSheetsConfigured = hasGoogleSheetsConfig();
  const initialUrlGuestId = getGuestIdFromUrl(initialGuestId);
  const initialError = isGoogleSheetsConfigured ? "" : getGoogleSheetsConfigError();
  const [guest, setGuest] = useState<Guest | null>(null);
  const [guestId, setGuestId] = useState(initialUrlGuestId);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<RSVPStatus | "">("");
  const [currentGuestStatus, setCurrentGuestStatus] = useState("");
  const [isGuestLoading, setIsGuestLoading] = useState(Boolean(isGoogleSheetsConfigured && initialUrlGuestId));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(initialError);

  useEffect(() => {
    let isCancelled = false;
    const urlGuestId = getGuestIdFromUrl(initialGuestId);

    if (!isGoogleSheetsConfigured) {
      return;
    }

    if (!urlGuestId) {
      return;
    }

    getGuestById(urlGuestId)
      .then((foundGuest) => {
        if (isCancelled) {
          return;
        }

        if (!foundGuest) {
          setGuest(null);
          setGuestId("");
          return;
        }

        setGuest(foundGuest);
        setGuestId(foundGuest.guestId);
        setFullName(foundGuest.fullName);
        setPhone(foundGuest.phone);

        if (foundGuest.status) {
          setCurrentGuestStatus(foundGuest.status);
        }

        if (isRSVPStatus(foundGuest.status)) {
          setStatus(foundGuest.status);
        }
      })
      .catch((fetchError) => {
        if (isCancelled) {
          return;
        }

        console.error(fetchError);
        setGuest(null);
        setGuestId("");
        setError("Не удалось загрузить данные гостя. Можно заполнить форму вручную.");
      })
      .finally(() => {
        if (!isCancelled) {
          setIsGuestLoading(false);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, [initialGuestId, isGoogleSheetsConfigured]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName) {
      setError("Введите ФИО");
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

    try {
      const result = await submitRSVP({
        fullName: trimmedName,
        phone: trimmedPhone,
        status,
        guestId,
        responseDate: new Date().toLocaleString("ru-RU"),
        sourceUrl: window.location.href
      });

      if (!result.success) {
        setError(result.error ?? "Не удалось сохранить ответ.");
        return;
      }

      setCurrentGuestStatus(status);
      setMessage(successMessages[status]);
    } catch (submitError) {
      console.error(submitError);
      setError(submitError instanceof Error ? submitError.message : "Не удалось отправить ответ.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="section-pad relative overflow-hidden pb-24 sm:pb-32">
      <div className="floral-corner floral-corner-left opacity-35" />
      <div className="section-shell grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
        <div>
          <p className="section-kicker">RSVP</p>
          <h2 className="section-title">{wedding.copy.rsvpTitle}</h2>
          <p className="section-copy mt-5 max-w-lg">{wedding.copy.rsvpText}</p>

          {isGuestLoading ? (
            <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-champagne/30 bg-milk/80 px-4 py-2 text-sm text-rosewood shadow-[0_12px_40px_rgba(111,75,72,0.08)]">
              <Loader2 className="animate-spin" size={16} />
              Загружаем данные гостя
            </div>
          ) : null}

          {guest ? (
            <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-champagne/30 bg-milk/80 px-4 py-2 text-sm text-rosewood shadow-[0_12px_40px_rgba(111,75,72,0.08)]">
              <Heart size={16} />
              {guest.fullName}, будем рады видеть вас на нашей свадьбе
            </div>
          ) : null}

          {currentGuestStatus ? (
            <p className="mt-4 max-w-md rounded-[18px] border border-sage/25 bg-sage/10 px-4 py-3 text-sm leading-6 text-ink">
              Ваш текущий ответ: {currentGuestStatus}
            </p>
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
            <span className="text-xs uppercase tracking-[0.22em] text-champagne">ФИО</span>
            <input
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              required
              className="focus-ring mt-2 h-14 w-full rounded-[18px] border border-champagne/25 bg-white/72 px-4 text-base text-ink outline-none transition focus:border-rosewood/50 focus:bg-white"
              placeholder="Введите ФИО"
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
                    aria-pressed={active}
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
            disabled={isSubmitting || isGuestLoading}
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
