# SafeDhaan Prototype

SafeDhaan is a deployable static prototype for a B2B rice-trade safety platform. It is based on the original business plan, with the SafeDhaan brand used throughout the app experience.

## What It Shows

- Miller dashboard for incoming verified orders
- Buyer verification score and order limits
- Escrow-first order flow
- GPS delivery proof workflow
- Lab-backed quality dispute resolution
- Mobile-responsive layout with light and dark mode

## Run Locally

Use any static server from this folder:

```powershell
python -m http.server 4173
```

Then open:

```text
http://localhost:4173
```

## Deploy

This can be deployed as a static site. Upload these files to Netlify, Vercel, GitHub Pages, Cloudflare Pages, or any normal web host:

- `index.html`
- `styles.css`
- `app.js`

No build step or backend is required for this prototype.
