import { NextResponse } from "next/server";
import type { GuestStatus, RSVPSubmission, RSVPSubmitAction } from "@/types";

type GoogleScriptResponse = {
  ok?: boolean;
  action?: RSVPSubmitAction;
  error?: string;
};

const statusLabels: Record<GuestStatus, string> = {
  coming: "Приду",
  "not-coming": "Не смогу присутствовать",
  remind: "Напомнить ближе к дате"
};

function isGuestStatus(value: unknown): value is GuestStatus {
  return value === "coming" || value === "not-coming" || value === "remind";
}

function getRequiredString(record: Record<string, unknown>, key: keyof RSVPSubmission): string | null {
  const value = record[key];
  return typeof value === "string" ? value.trim() : null;
}

function parseSubmission(value: unknown): RSVPSubmission | null {
  if (!value || typeof value !== "object") {
    return null;
  }

  const record = value as Record<string, unknown>;
  const fullName = getRequiredString(record, "fullName");
  const phone = getRequiredString(record, "phone");
  const responseDate = getRequiredString(record, "responseDate");
  const guestId = getRequiredString(record, "guestId") ?? "";
  const sourceUrl = getRequiredString(record, "sourceUrl") ?? "";
  const status = record.status;

  if (!fullName || !phone || !responseDate || !isGuestStatus(status)) {
    return null;
  }

  return {
    fullName,
    phone,
    status,
    responseDate,
    guestId,
    sourceUrl
  };
}

function parseGoogleScriptResponse(text: string): GoogleScriptResponse {
  if (!text.trim()) {
    return {};
  }

  try {
    return JSON.parse(text) as GoogleScriptResponse;
  } catch {
    return {};
  }
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Некорректный JSON" }, { status: 400 });
  }

  const payload = parseSubmission(body);

  if (!payload) {
    return NextResponse.json({ ok: false, error: "Некорректные данные RSVP" }, { status: 400 });
  }

  const webhookUrl = process.env.GOOGLE_SCRIPT_URL ?? process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL;
  const sheetsPayload = {
    ...payload,
    status: statusLabels[payload.status]
  };

  if (!webhookUrl) {
    console.info("RSVP saved locally. Connect Google Sheets webhook to persist it.", sheetsPayload);
    return NextResponse.json({ ok: true, skipped: true });
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify(sheetsPayload),
      cache: "no-store"
    });

    const scriptResult = parseGoogleScriptResponse(await response.text());

    if (!response.ok || scriptResult.ok === false) {
      return NextResponse.json(
        {
          ok: false,
          error: scriptResult.error ?? "Не удалось сохранить ответ в Google Sheets"
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      action: scriptResult.action === "updated" ? "updated" : "created"
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : "Не удалось отправить ответ"
      },
      { status: 502 }
    );
  }
}
