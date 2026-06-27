import { guests } from "@/data/guests";
import type { Guest } from "@/types";

export function findGuestById(guestId?: string | null): Guest | null {
  if (!guestId) {
    return null;
  }

  const normalized = guestId.trim().toLowerCase();
  return guests.find((guest) => guest.guestId.toLowerCase() === normalized) ?? null;
}

export function getGuestIdFromUrl(search = typeof window !== "undefined" ? window.location.search : ""): string | null {
  const params = new URLSearchParams(search);
  const guestId = params.get("guest")?.trim();
  return guestId || null;
}

export function getGuestFromUrl(search?: string): Guest | null {
  return findGuestById(getGuestIdFromUrl(search));
}
