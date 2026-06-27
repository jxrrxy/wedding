import Link from "next/link";
import { wedding } from "@/data/wedding";

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-items-center px-4 text-center">
      <div className="premium-panel max-w-md p-8">
        <p className="text-xs uppercase tracking-[0.32em] text-champagne">404</p>
        <h1 className="mt-3 font-serif text-5xl text-ink">Страница не найдена</h1>
        <p className="mt-4 text-sm leading-6 text-ink/64">
          Приглашение {wedding.couple.displayNames} доступно на главной странице.
        </p>
        <Link
          href="/"
          className="focus-ring mt-7 inline-flex min-h-12 items-center rounded-full bg-ink px-6 text-sm font-medium text-milk shadow-premium transition hover:-translate-y-0.5 hover:bg-rosewood"
        >
          Вернуться к приглашению
        </Link>
      </div>
    </main>
  );
}
