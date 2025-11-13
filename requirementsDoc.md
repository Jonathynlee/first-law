First Law — Full Stack E-commerce (Cursor Prompt)

Brand: First Law — premium liquid pre-workout. Theme: Newton’s First Law (“an object in motion stays in motion”).
Goal: Build a high-converting storefront inspired by getrawnutrition.com with Stripe checkout and optional 3D product viewing (.glb) via React-Three-Fiber.

Hard Requirements

Frontend: React + TypeScript, Vite, React Router, Material UI (MUI)

3D: React-Three-Fiber (R3F) + Drei to render .glb

Backend: Node.js + TypeScript + Express

Payments: Stripe (Checkout for MVP) with secure webhooks

Data: Start with in-repo JSON for product catalog; easy to swap to DB later

Quality: ESLint, Prettier, Vitest + React Testing Library; Playwright E2E (basic)

Perf/SEO/AXE: LCP < 2.5s, CLS < 0.1, WCAG 2.2 AA basics

What to Build (Deliverables)
1) Repo & Workspaces

Create a monorepo:

first-law/
  apps/
    web/                 # Vite React app (MUI, R3F)
    server/              # Express (TS) API
  packages/
    types/               # Shared TypeScript types
  .github/workflows/ci.yml
  README.md
  CURSOR_PROMPT.md

2) Frontend (apps/web)

Pages: Home, Products (PLP), Product Detail (PDP), Cart, Checkout Success, About, FAQ, Policies.

MUI theme with dark base + neon/volt accent; motion/inertia visual cues.

Product tiles (MUI Cards) that show image or toggle to 3D viewer (R3F) for .glb.

Cart: Drawer + full page; persisted to localStorage.

API client: fetch products, product by slug, create Stripe checkout session.

3) Backend (apps/server)

Endpoints:

GET /api/products (list)

GET /api/products/:slug (detail)

POST /api/checkout/session (creates Stripe Checkout session)

POST /api/webhooks/stripe (verifies signature; marks orders paid)

Use product JSON file as a simple datastore; create order records in memory or JSON for MVP.

4) 3D Viewer (React-Three-Fiber)

ProductModelViewer.tsx: loads .glb with GLTFLoader (via Drei), OrbitControls, auto-rotate toggle, poster fallback, and lazy mount (IntersectionObserver / suspense).

Performance guardrails: PLP tiles only instantiate R3F when toggled/visible.

5) Payments (Stripe)

MVP: Stripe Checkout redirect URL from backend; handle success/cancel routes.

Webhook events to handle: checkout.session.completed, payment_intent.succeeded.

Store public key in frontend, secret + webhook secret on server only.

Notes for Cursor

Prefer Stripe Checkout for MVP (lowest integration effort, PCI-safe).

Only mount the R3F canvas on demand (intersection or explicit toggle) to keep PLP smooth.

Keep product data in apps/server/src/store/products.json with at least one entry including glbModel.

Make the design feel kinetic: subtle motion accents, but respect performance and reduce layout shift.