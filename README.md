# Mim Boutique

Handmade katha, chadar, rumal and kids clothing — external (customer-facing) UI only.

- Static HTML/CSS/JS, no build step, no modals — every product and info topic has its own page.
- 20 demo products (6 katha, 5 chadar, 4 rumal, 5 kids) with cart, checkout, payment and order-success pages.
- Cart/wishlist use browser localStorage. Prices, contact info and product photos are placeholders to replace.

## Run locally
Open `index.html` in a browser, or serve the folder with any static server.

## Deploy
GitHub Pages: Settings → Pages → Deploy from branch `main` / root.
Vercel: Import this repo as a project (Framework Preset: Other, Root Directory: `./`,
no build command, output = repository root). `vercel.json` is included
(clean URLs, cache + security headers). Every push to `main` deploys production.

Contact: 01741-328677 · fahimaalimim@gmail.com
