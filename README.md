# MediStock — Pharmacy Inventory Management (Frontend)

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Shadcn UI (Base UI) · TanStack Query & Table · React Hook Form + Zod · Zustand · Recharts · Sonner.

## Getting started

```bash
cp .env.example .env.local   # then adjust values
npm install
npm run dev                  # http://localhost:3000
```

| Variable | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | `http://localhost:5000/api/v1` | Base URL of the Node.js backend |
| `NEXT_PUBLIC_USE_MOCKS` | `true` | `true` serves in-memory mock data; set `false` to call the real API |

Demo logins in mock mode (password `Password@123`): `admin@medistock.app`, `pharmacist@medistock.app`, `staff@medistock.app`.

## Scripts

`npm run dev` · `npm run build` · `npm start` · `npm run lint` · `npx tsc --noEmit`

## Architecture

- `src/app` — routes only (thin server components). `(auth)` and `(dashboard)` route groups.
- `src/features/<module>` — client feature components and React Query hooks per module.
- `src/services` — one service per domain. Each file documents its REST contract and exports either the Axios implementation or the mock (`src/services/mocks`) based on `NEXT_PUBLIC_USE_MOCKS`. UI never imports mock data directly.
- `src/components` — `ui` (Shadcn primitives), `common`, `tables` (reusable DataTable), `forms`, `charts`, `dialogs`, `layout`.
- `src/lib` — Axios client + interceptors, Zod schemas, constants (navigation, permissions, query keys), utilities (formatting, FEFO/expiry, GST invoice math, CSV/Excel export).
- `src/store` — Zustand stores (auth, UI, POS cart).
- `src/proxy.ts` — optimistic redirect for signed-out users (Next 16 "proxy", formerly middleware).

## Security note

Route protection and role-based navigation in this frontend are UX only. The backend **must** authenticate every request and enforce role permissions, stock/batch validation, pricing and totals server-side.
