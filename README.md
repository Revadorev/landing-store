# Landing Store

A one-product landing page store with order dashboard, built with Next.js 14, Tailwind CSS, and Supabase.

## Setup

### 1. Supabase Table

Run the SQL in `supabase/migrations/001_create_orders.sql` in your [Supabase SQL Editor](https://supabase.com/dashboard/project/rbqlwursrvrfpnstpzvk/sql).

### 2. Environment Variables

Copy `.env.example` to `.env.local` and fill in your values.

### 3. Install & Run

```bash
npm install
npm run dev
```

## Pages

- `/` — Product landing page with order form
- `/dashboard` — Password-protected orders dashboard (default password: `admin123`)

## API Routes

- `POST /api/orders` — Submit a new order
- `GET /api/dashboard/orders` — List orders (requires `x-dashboard-password` header)
- `PATCH /api/dashboard/orders/:id` — Update order status

## Customizing the Product

Edit the `PRODUCT` constant in `app/page.tsx`:

```ts
const PRODUCT = {
  name: 'Your Product Name',
  slug: 'your-product-slug',
  description: 'Your product description',
  price: 99.99,
}
```

## Deploy

Deployed on Vercel. Set environment variables in the Vercel project settings.
