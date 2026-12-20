# TaxScholar

AI tax research platform: a public marketing site plus a working app (auth, research chat with live-grounded sources, file uploads, agentic workflows, documents, projects, billing, usage limits).

Stack: Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · Supabase (Auth, Postgres + RLS, Storage) · Gemini API · Stripe Payment Links.

## 1. Local setup
```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev
```

## 2. Supabase (required, one-time)
1. Open **Supabase → SQL Editor**, paste all of `supabase/schema.sql`, and run it. It creates the tables, row-level-security policies, the private `client-files` bucket and its policies.
2. **Authentication → URL Configuration**: set *Site URL* to your production domain and add `https://YOUR-DOMAIN/auth/callback` to *Redirect URLs* (needed for email confirmation and password reset links).
3. Optional: **Authentication → Providers → Email**: keep "Confirm email" on for production. Sign-up handles both modes.

## 3. AI (Gemini)
Set `GEMINI_API_KEY` (server-side only). Without it, research and workflows return a clear "AI not configured" error — nothing is faked. `GEMINI_MODEL` defaults to `gemini-2.5-flash`. Research uses Google Search grounding so sources are real, openable URLs.

## 4. Payments (Stripe)
- The three plan links are set via `NEXT_PUBLIC_STRIPE_LINK_SOLO|PRO|FIRM` ($47 / $57 / $97). The billing page appends `client_reference_id=<user id>` so a payment can be tied to an account.
- **Plans are activated only by a verified webhook** (never by the redirect). In Stripe → Developers → Webhooks add endpoint `https://YOUR-DOMAIN/api/stripe/webhook` with events `checkout.session.completed`, `invoice.paid`, `customer.subscription.deleted`, then set `STRIPE_WEBHOOK_SECRET`, `STRIPE_SECRET_KEY` and `SUPABASE_SERVICE_ROLE_KEY`.
- Plan is matched from the paid amount (4700 / 5700 / 9700 cents). In each Payment Link's settings, optionally set the after-payment redirect to `https://YOUR-DOMAIN/app/billing?paid=1`.
- Trusted manual activation (if needed): see the SQL comment at the bottom of `supabase/schema.sql`.
- The supplied links are **test-mode** links; swap them for live links before launch.

## 5. Deploy on Hostinger (Node.js Web App / Business or Cloud plan)
1. Push this repo to GitHub, then in hPanel choose **Websites → Add website → Node.js Apps → Import Git Repository**.
2. Framework: **Next.js**; Node 20+ (22 works). Build command `npm run build`, start command `npm start` (it honours `PORT`).
3. Add every variable from `.env.example` under **Environment variables** (the `NEXT_PUBLIC_*` ones must be present at build time, so set them before the first build / redeploy after changing them).
4. Point your domain, enable SSL, then update Supabase *Site URL* / redirect URLs and the Stripe webhook URL to the final domain.

## Environment variables
See `.env.example` (all documented). Never commit `.env.local`.

## Project map
- `src/app/(site)` public pages (home, pricing, contact, plus data-driven pages from `src/lib/content.ts`)
- `src/app/(auth)` sign in / get started / password recovery · `src/app/auth` callback + sign-out
- `src/app/app` protected workspace (dashboard, research, workflows, documents, files, projects, billing, settings)
- `src/app/api` research, workflows, Stripe webhook · `src/middleware.ts` session refresh + route protection
- `supabase/schema.sql` database, RLS and storage

## Honest limitations
- AI answers can be wrong; the product frames them as drafts for professional review.
- No SOC 2 or similar certification is claimed.
- Word export is an HTML-based `.doc` file; PDF is via the browser's *Print → Save as PDF*.
