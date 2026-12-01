# UniNiaga — Pasar Kampus Anda

The supplied `UniNiaga-Vercel(1).zip` contains just three files (`index.html`, `vercel.json`, and a short Malay `README.md`). They link/redirect to the client's ChatGPT-hosted page; the README mentions a separate `UniNiaga-source.zip`, which was not included. No original application source, product assets, routes, backend, or dependencies were present. This project recreates the brand direction as a polished Malay-language campus marketplace demo; product names, imagery, prices, and copy below are demo content.

## What's included

- Responsive storefront, categories, product search, favourites and local-storage cart.
- Supabase Auth email/password registration and login.
- Quantity changes, removal, checkout form, order confirmation, order history.
- Supabase Postgres orders and line items with row-level security.
- Demo checkout only. There is no payment processor, inventory reservation, seller portal, or actual fulfilment.

## Set up Supabase

1. Create a free project at [supabase.com](https://supabase.com).
2. In **Project Settings → API**, copy the project URL and publishable/anon key.
3. Open **SQL Editor**, paste and run [`supabase/schema.sql`](supabase/schema.sql).
4. In **Authentication → URL Configuration**, set the local URL to `http://localhost:3000` and add your deployed Vercel URL to the redirect allow list. For a quick demo you may turn off **Confirm email** under Authentication settings; otherwise users must confirm their email before logging in.
5. Copy `.env.example` to `.env.local` and set the two Supabase values. The publishable/anon key is designed for browser use; row-level security in the supplied SQL limits each signed-in customer to their own orders.

## Run and deploy

```bash
npm install
npm run dev
```

Open `http://localhost:3000`, create a demo user, add products and checkout. For Vercel, import this folder as the project root, add the same environment variables in **Project Settings → Environment Variables**, deploy, then add the production URL to Supabase Auth's site URL/redirect allow list and redeploy if needed. `vercel.json` selects the Singapore region; change it if your audience is elsewhere.

No pre-created demo credentials are shipped because public credentials would be unsafe and Supabase projects are owner-specific. Create a presenter account on the deployed site. For a presentation, use a dedicated demo inbox or switch email confirmation off for that demo project.

## Data flow and limits

The browser stores the temporary cart. Supabase Auth keeps the user's session in the browser, while Supabase Postgres stores orders and line items. Row-level security policies restrict reads and writes to the signed-in customer's own orders. This direct-to-Supabase setup avoids a custom server API and private service key, making the Vercel deployment smaller and easier. It is intended for a demo: prices are from the client catalogue, and production should move order creation into a database transaction or server function that validates prices, add rate limiting and inventory management, and integrate a real payment provider. Demo photos are served by Unsplash; replace these URLs with client-approved assets before production.

## Ten-minute presentation

1. **0:00–1:00 — Welcome:** introduce UniNiaga as a community marketplace built for campus life.
2. **1:00–2:30 — Create account:** register with the presenter email, then log in. (With confirmation enabled, verify the inbox first.)
3. **2:30–4:00 — Browse:** search or filter categories; show the product cards, seller names and local picks.
4. **4:00–6:00 — Build a basket:** add two products, adjust a quantity, remove one, and point out the live total.
5. **6:00–8:30 — Place the demo order:** enter a name, phone and delivery address. Explain that payment is intentionally simulated; submit and show the confirmation.
6. **8:30–10:00 — Show persistence:** open the account order history, then Supabase **Table Editor → orders** and **order_items** to show the stored record and its line items.
