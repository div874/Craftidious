# Craftidious custom ecommerce starter

A custom-coded Next.js + TypeScript storefront starter for Craftidious. It includes a responsive editorial-style homepage, shop/category filtering, product detail pages, client-side cart, and a temporary WhatsApp-assisted checkout route.

## Run locally

1. Install Node.js 20.9+.
2. Copy `.env.example` to `.env.local` and fill in credentials as integrations are added.
3. Run `npm install`.
4. Run `npm run dev` and open http://localhost:3000.

## Important implementation status

This is a frontend MVP scaffold, not a production-ready live store yet.

- Product records, prices and images in `lib/products.ts` are sample placeholders. Replace them with approved Craftidious catalogue data.
- Cart state is currently in-memory and resets on refresh. Persist it before launch.
- Checkout is intentionally a WhatsApp-assisted placeholder. No live payment is accepted.
- Razorpay server-side order creation, signature verification and webhook handling must be implemented and tested before accepting payments.
- Add database schema/migrations, admin authentication, inventory reservation, order emails, shipping integration, tax/shipping rules, privacy/terms/returns pages and monitoring before production.
- Replace the sample email and verify the WhatsApp number with the business.

## Suggested production sequence

1. Confirm product catalogue, SKU, price, stock, variants and shipping dimensions.
2. Set up PostgreSQL + Prisma and seed approved products.
3. Build secure admin dashboard and authentication/roles.
4. Implement persistent cart and customer checkout details.
5. Integrate Razorpay (server-side order creation, payment signature verification, webhook idempotency).
6. Integrate shipping provider and tracking.
7. Add policies, analytics, SEO metadata/schema and accessibility checks.
8. Configure domain, DNS, Vercel environment variables and production payment keys.

## Brand notes

Initial visual direction is warm ivory, muted rose, antique gold and deep brown with editorial serif headings. This is a proposed direction based on the Instagram screenshots and should be approved by the owners.
