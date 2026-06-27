# Wedding Invitation

Premium mobile-first wedding invitation built with Next.js, TypeScript, Tailwind CSS and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

## Edit content

Wedding content is in `src/data/wedding.ts`: names, date, venue, map links, program, copy and image paths.

Guest links are configured in `src/data/guests.ts`.

Personal links work like:

```text
http://localhost:3000?guest=ivan-ivanov
http://localhost:3000?guest=maria-petrova
http://localhost:3000?guest=aigerim-sultanova
```

If a matching guest ID exists in `src/data/guests.ts`, the RSVP form pre-fills the guest full name and phone. If not, the guest enters them manually.

Generate personal links in code with:

```ts
import { formatPersonalGuestLinks } from "@/lib/personalLinks";

const links = formatPersonalGuestLinks("http://localhost:3000");
```

Example output:

```text
Иван Иванов — http://localhost:3000/?guest=ivan-ivanov
Мария Петрова — http://localhost:3000/?guest=maria-petrova
```

## Google Sheets RSVP

Set the Google Apps Script web app URL in `.env.local`:

```bash
GOOGLE_SCRIPT_URL=
```

`NEXT_PUBLIC_GOOGLE_SCRIPT_URL` is also supported for existing deployments, but `GOOGLE_SCRIPT_URL` is preferred because only the Next.js API route needs the webhook URL.

The browser submits RSVP data to `/api/rsvp`. The API route sends this payload to Google Apps Script:

```json
{
  "fullName": "Иван Иванов",
  "phone": "+7 777 000 00 00",
  "status": "Приду",
  "guestId": "ivan-ivanov",
  "responseDate": "25.06.2026, 12:40:00",
  "sourceUrl": "http://localhost:3000/?guest=ivan-ivanov"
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

If the webhook URL is empty, the form stores the latest test response in `localStorage` under `wedding-rsvp-preview`.
