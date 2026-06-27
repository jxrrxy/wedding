import type { Guest } from "@/types";

export type PersonalGuestLink = {
  guest: Guest;
  url: string;
  label: string;
};

export function buildGuestLink(baseUrl: string, guestId: string): string {
  const cleanBaseUrl = baseUrl.replace(/\/+$/, "");
  return `${cleanBaseUrl}/?guest=${encodeURIComponent(guestId)}`;
}

export const createPersonalGuestLink = buildGuestLink;

export function generatePersonalGuestLinks(baseUrl: string, guestList: readonly Guest[]): PersonalGuestLink[] {
  return guestList.map((guest) => {
    const url = buildGuestLink(baseUrl, guest.guestId);

    return {
      guest,
      url,
      label: `${guest.fullName} — ${url}`
    };
  });
}

export function formatPersonalGuestLinks(baseUrl: string, guestList: readonly Guest[]): string {
  return generatePersonalGuestLinks(baseUrl, guestList)
    .map(({ label }) => label)
    .join("\n");
}
