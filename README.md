# StubsNow

Internal tool to generate pay stub PDFs on demand. Multi-step wizard for
company, employee, salary and pay date details, with an instant PDF preview
and download. No database, no accounts — everything lives in the browser for
the duration of the session and the PDF is generated client-side.

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- Zustand for in-memory wizard state
- `@react-pdf/renderer` for client-side PDF generation (no server function
  required — the PDF is built directly in the browser)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and click **Create Pay
Stub**.

## How it works

- `src/lib/types.ts` — data model for the whole form
- `src/lib/store.ts` — Zustand store holding wizard step + form data
- `src/lib/tax.ts` / `src/lib/payroll.ts` — simplified withholding estimator
  (federal, Social Security, Medicare, state) and per-stub calculations.
  These are estimates for generating a realistic-looking stub, not a
  compliance-grade payroll engine.
- `src/lib/payDates.ts` — retroactive pay date generation
- `src/lib/pdf/` — the two stub templates (`MinimalStubPage`, `BlueStubPage`)
  and the direct deposit slip, rendered with `@react-pdf/renderer`
- `src/components/steps/` — one component per wizard step
- `src/app/create/page.tsx` — wizard controller

## Deploying to Vercel

No environment variables or backend services are required. Push to a Git
repo, import it in Vercel, and deploy — it's a static/client-rendered Next.js
app.
