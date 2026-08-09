# SwiftHaul Logistics

A mobile-first MVP website for **SwiftHaul Logistics**, a Ghanaian student-focused
luggage pickup and delivery startup. Students book a delivery, a SwiftHaul
coordinator confirms the route and price by phone/WhatsApp, and a verified
driver partner handles the pickup and delivery.

This is intentionally a **no-database MVP**: there are no accounts, no admin
dashboard, and no backend. Booking requests are submitted via
[Web3Forms](https://web3forms.com) directly to your inbox.

## Tech stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com)
- [Web3Forms](https://web3forms.com) for the booking form (no backend needed)
- [lucide-react](https://lucide.dev) for icons

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Configuring Web3Forms (required for the booking form to submit)

1. Go to [web3forms.com](https://web3forms.com) and get a free **Access Key**
   sent to the email address where you want booking requests delivered.
2. Copy `.env.example` to `.env.local`:

   ```bash
   cp .env.example .env.local
   ```

3. Paste your key into `.env.local`:

   ```env
   NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your-real-access-key
   ```

4. Restart the dev server. Test bookings will now land in your inbox with the
   booking reference, customer details, route, and luggage info.

This key is meant to be public/client-side — Web3Forms is designed to accept
submissions directly from the browser and filters spam server-side.

## Configuring business info

Everything editable lives in **`lib/config.ts`**:

```ts
export const swiftHaulConfig = {
  pricing: {
    localRatePerKg: 5.00,   // GH₵ per kg, local/campus routes
    minimumFare: 15,       // placeholder — adjust freely
  },
  contact: {
    phone: "...",
    whatsapp: "...",       // digits only, international format, no leading +
    email: "...",
  },
  routes: [
    // add/edit/remove routes and their status ("available" | "coming-soon") here
  ],
};
```

Changing pricing, contact details, or routes only requires editing this one
file — nothing else needs to change.

### WhatsApp number

Set `contact.whatsapp` in `lib/config.ts` (digits only, e.g. `233241234567`
for a Ghana number in international format, no `+`). The helper in
`lib/whatsapp.ts` builds every WhatsApp link in the app from this one value.

### Routes

Each route in `lib/config.ts` has a `status` of `"available"` or
`"coming-soon"`. The Routes section on the homepage renders this
automatically — no other file needs editing to add a new route or flip a
route live.

## Project structure

```text
app/
  page.tsx           → homepage (assembles all sections)
  book/page.tsx       → booking page
  layout.tsx          → fonts, metadata, Nav/Footer shell
components/
  Hero.tsx, Routes.tsx, Pricing.tsx, FAQ.tsx, ...  → homepage sections
  BookingForm.tsx      → the multi-section booking form
  form/                → reusable form field components
lib/
  config.ts            → all editable business configuration
  booking.ts           → booking reference + price estimator logic
  whatsapp.ts          → WhatsApp link helper
```

## Deploying to Vercel

1. Push this project to a GitHub repo.
2. Import the repo at [vercel.com/new](https://vercel.com/new).
3. Add the environment variable `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` in the
   Vercel project settings (Settings → Environment Variables).
4. Deploy. No other configuration is required — there's no database to
   provision.

## What's intentionally NOT included (v1)

- User/driver/admin accounts or authentication
- A database — booking requests go straight to email via Web3Forms
- Real-time tracking, payments, or automated SMS
- Real contact details, testimonials, or driver names — replace the
  placeholders in `lib/config.ts` before launch

These are listed here as natural next steps once the business model is
validated — the codebase is structured so none of them require a rewrite.
