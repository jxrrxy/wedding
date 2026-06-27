import type { Guest, RSVPFormData, RSVPSubmitAction } from "@/types";

type GuestLookupResponse = {
  success?: boolean;
  guest?: unknown;
  error?: string;
};

export type SubmitRSVPResult = {
  success: boolean;
  action?: RSVPSubmitAction;
  error?: string;
};

type ScriptSubmitResponse = {
  success?: boolean;
  ok?: boolean;
  action?: RSVPSubmitAction;
  error?: string;
};

const missingScriptUrlMessage =
  "RSVP временно недоступен: не указан адрес Google Sheets webhook.";

function getGoogleScriptUrl(): string | null {
  const scriptUrl = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL?.trim();

  if (!scriptUrl) {
    console.error("NEXT_PUBLIC_GOOGLE_SCRIPT_URL is not configured.");
    return null;
  }

  return scriptUrl;
}

function buildGuestRequestUrl(scriptUrl: string, guestId: string): string {
  const url = new URL(scriptUrl);
  url.searchParams.set("action", "guest");
  url.searchParams.set("id", guestId);
  return url.toString();
}

function normalizeGuest(value: unknown): Guest | null {
  if (!value || typeof value !== "object") {
    return null;
  }

  const guest = value as Partial<Guest> & { phone?: unknown };

  if (typeof guest.fullName !== "string" || typeof guest.guestId !== "string") {
    return null;
  }

  return {
    fullName: guest.fullName,
    phone: guest.phone === undefined || guest.phone === null ? "" : String(guest.phone),
    guestId: guest.guestId,
    personalLink: typeof guest.personalLink === "string" ? guest.personalLink : undefined,
    status: typeof guest.status === "string" ? guest.status : undefined
  };
}

function normalizeSubmitResponse(value: unknown): SubmitRSVPResult {
  if (!value || typeof value !== "object") {
    return { success: true };
  }

  const result = value as ScriptSubmitResponse;
  const success = result.success ?? result.ok ?? true;

  return {
    success,
    action: result.action,
    error: result.error
  };
}

function parseJsonSafely(text: string): unknown {
  if (!text.trim()) {
    return null;
  }

  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

export function hasGoogleSheetsConfig(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL?.trim());
}

export function getGoogleSheetsConfigError(): string {
  return missingScriptUrlMessage;
}

export async function getGuestById(guestId: string): Promise<Guest | null> {
  const scriptUrl = getGoogleScriptUrl();
  const normalizedGuestId = guestId.trim();

  if (!scriptUrl || !normalizedGuestId) {
    return null;
  }

  const response = await fetch(buildGuestRequestUrl(scriptUrl, normalizedGuestId), {
    method: "GET",
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error("Не удалось получить данные гостя.");
  }

  const result = (await response.json()) as GuestLookupResponse;

  const guest = normalizeGuest(result.guest);

  if (!result.success || !guest) {
    return null;
  }

  return guest;
}

export async function submitRSVP(data: RSVPFormData): Promise<SubmitRSVPResult> {
  const scriptUrl = getGoogleScriptUrl();

  if (!scriptUrl) {
    return {
      success: false,
      error: missingScriptUrlMessage
    };
  }

  const response = await fetch(scriptUrl, {
    method: "POST",
    headers: {
      "Content-Type": "text/plain;charset=utf-8"
    },
    body: JSON.stringify(data),
    cache: "no-store"
  });

  const resultText = await response.text();
  const resultBody = parseJsonSafely(resultText);
  const result = normalizeSubmitResponse(resultBody);

  if (!response.ok || !result.success) {
    return {
      success: false,
      error: result.error ?? "Не удалось сохранить ответ в Google Sheets."
    };
  }

  return result;
}
