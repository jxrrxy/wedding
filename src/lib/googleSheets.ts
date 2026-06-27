import type { GuestStatus, RSVPSubmission, RSVPSubmitAction } from "@/types";

type SubmitResult = {
  ok: boolean;
  action?: RSVPSubmitAction;
  skipped?: boolean;
  error?: string;
};

type ApiSubmitResult = SubmitResult;

const statusLabels: Record<GuestStatus, string> = {
  coming: "Приду",
  "not-coming": "Не смогу присутствовать",
  remind: "Напомнить ближе к дате"
};

const latestLocalStorageKey = "wedding-rsvp-preview";

function getGuestStorageKey(guestId: string): string {
  return `wedding-rsvp-preview:${guestId}`;
}

function getLocalAction(payload: RSVPSubmission): RSVPSubmitAction {
  if (!payload.guestId) {
    return "created";
  }

  return localStorage.getItem(getGuestStorageKey(payload.guestId)) ? "updated" : "created";
}

function saveLocalRSVP(payload: RSVPSubmission): void {
  const localPayload = {
    ...payload,
    status: statusLabels[payload.status]
  };

  localStorage.setItem(latestLocalStorageKey, JSON.stringify(localPayload));

  if (payload.guestId) {
    localStorage.setItem(getGuestStorageKey(payload.guestId), JSON.stringify(localPayload));
  }
}

function isApiSubmitResult(value: unknown): value is ApiSubmitResult {
  if (!value || typeof value !== "object") {
    return false;
  }

  const result = value as Partial<ApiSubmitResult>;
  return typeof result.ok === "boolean";
}

export async function submitRSVP(payload: RSVPSubmission): Promise<SubmitResult> {
  try {
    const response = await fetch("/api/rsvp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const resultBody: unknown = await response.json().catch(() => null);
    const result = isApiSubmitResult(resultBody) ? resultBody : null;

    if (!response.ok || !result?.ok) {
      return {
        ok: false,
        error: result?.error ?? "Не удалось сохранить ответ"
      };
    }

    if (result.skipped) {
      const action = getLocalAction(payload);
      saveLocalRSVP(payload);
      return { ok: true, skipped: true, action };
    }

    return { ok: true, action: result.action === "updated" ? "updated" : "created" };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Не удалось отправить ответ"
    };
  }
}
