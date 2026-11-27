# PlantPal

PlantPal is a responsive vanilla HTML/CSS/JavaScript plant marketplace demo.

## Run locally

1. Open the project in VS Code.
2. Start a local server, for example:
   `npx serve .`
3. Open the address printed by the server.

The demo currently persists products, users, cart items, wishlist items, and orders in browser `localStorage`.

## Connect Supabase

1. Create a project at supabase.com.
2. Open the Supabase SQL editor and run `database/plantpal.sql`.
3. In Supabase, enable Email authentication.
4. Create buckets named `plant-images` and `nursery-images` if using image uploads.
5. Add the Supabase JS CDN and `js/supabase.js` to the page, then replace the placeholders in `js/supabase.js` with the project URL and public anon key.
6. Use only the anon/publishable key in frontend code. Never use the service-role key.

The SQL schema includes users, nurseries, categories, products, orders, order items, diagnoses, reviews, and role-aware row-level security policies.
