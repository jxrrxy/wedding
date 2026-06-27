import { guests } from "@/data/guests";
import type { Guest } from "@/types";

export type PersonalGuestLink = {
  guest: Guest;
  url: string;
  label: string;
};

export function createPersonalGuestLink(baseUrl: string, guestId: string): string {
  const url = new URL(baseUrl);
  url.searchParams.set("guest", guestId);
  return url.toString();
}

export function generatePersonalGuestLinks(
  baseUrl: string,
  guestList: readonly Guest[] = guests
): PersonalGuestLink[] {
  return guestList.map((guest) => {
    const url = createPersonalGuestLink(baseUrl, guest.id);

    return {
      guest,
      url,
      label: `${guest.fullName} — ${url}`
    };
  });
}

export function formatPersonalGuestLinks(baseUrl: string, guestList: readonly Guest[] = guests): string {
  return generatePersonalGuestLinks(baseUrl, guestList)
    .map(({ label }) => label)
    .join("\n");
}
