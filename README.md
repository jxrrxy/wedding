# Wedding Invitation

Premium mobile-first wedding invitation built with Next.js, TypeScript, Tailwind CSS and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

## Edit content

Wedding content is in `src/data/wedding.ts`: names, date, venue, map links, program, copy and image paths.

Guest data is loaded from Google Sheets through Apps Script. Do not store the real guest list in frontend code.

Personal links work like:

```text
http://localhost:3000/?guest=ahilbekov-said
```

If Google Sheets returns a matching guest, the RSVP form pre-fills full name and phone. If the `guest` parameter is missing or not found, the guest enters them manually.

Generate personal links in code with:

```ts
import { buildGuestLink } from "@/lib/personalLinks";

const link = buildGuestLink("https://wedding-fawn-tau.vercel.app/", "ahilbekov-said");
```

Example output:

```text
https://wedding-fawn-tau.vercel.app/?guest=ahilbekov-said
```

## Google Sheets RSVP

Set the Google Apps Script web app URL in `.env.local`:

```bash
NEXT_PUBLIC_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/PASTE_WEB_APP_ID_HERE/exec
```

The browser loads a personal guest with:

```text
GET ${NEXT_PUBLIC_GOOGLE_SCRIPT_URL}?action=guest&id=guest-id
```

The browser submits RSVP data directly to `NEXT_PUBLIC_GOOGLE_SCRIPT_URL`:

```json
{
  "fullName": "Ахилбеков Саид",
  "phone": "+7 777 000 00 00",
  "status": "Приду",
  "guestId": "ahilbekov-said",
  "responseDate": "25.06.2026, 12:40:00",
  "sourceUrl": "https://wedding-fawn-tau.vercel.app/?guest=ahilbekov-said"
}
```

Google Sheets columns:

```text
Дата ответа | Имя гостя | Номер | Статус | Guest ID | Source URL
```

Use `google-apps-script/rsvp-webhook.gs` as the Google Apps Script handler. It:

- creates the header if the sheet is empty;
- stores the phone column as text;
- updates the existing row when `Guest ID` already exists;
- creates a new row when `Guest ID` is empty or new;
- returns `{ "ok": true, "action": "created" }` or `{ "ok": true, "action": "updated" }`.

If `NEXT_PUBLIC_GOOGLE_SCRIPT_URL` is empty, the form shows a user-friendly error and logs the missing configuration in the console.
