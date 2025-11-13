# First Law — Full Stack E-commerce

Monorepo for a premium pre-workout storefront. Frontend: Vite + React + TS + MUI + R3F. Backend: Express + TS. Payments: Stripe Checkout.

Quick start:

```bash
npm install
npm run dev
```

Apps:
- apps/web — storefront (Vite React)
- apps/server — API (Express TS)

Packages:
- packages/types — shared TypeScript types

Environment:
- apps/server: STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET
- apps/web: VITE_STRIPE_PUBLIC_KEY (optional for future Stripe.js usage)


