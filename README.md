# 🦁 ChopNsukka • LionBites

The UNN & Nsukka campus super-app: order from 8 local eateries, split delivery with **Hostel Drop** lodge pools, send **OgigeDirect** market runners, buy and sell student items through **LionEscrow**, and track every order with a 4-digit delivery PIN. Vendor Portal and Rider Hub screens are included.

> This is a front-end prototype: payments, wallet top-ups and riders are simulated in the browser.

## Run it

```bash
npm install
npm run dev
```

Production build: `npm run build` (output in `dist/`), preview with `npm run preview`.

## Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · lucide-react icons

## What's new in v2.1

- **Saved on your device** – wallet, LionPoints, basket, orders, favourites, location, vendor menu changes and declutter listings survive a page refresh (localStorage). A *Reset demo data* button sits in the LionWallet panel.
- **Installable app (PWA)** – manifest, icon and an offline service worker, so students can add it to their home screen and reopen it on weak network.
- **Open in WhatsApp** – the WhatsApp checkout now opens the order summary straight in WhatsApp (`wa.me`), not only copy-to-clipboard.
- **Escape closes** the top-most modal or drawer.
- **Fixes**
  - Rider Hub no longer reveals the customer's delivery PIN when a wrong PIN is entered.
  - Joining a lodge pool now shows the new (lower) fee instead of the old one.
  - Advancing an order to "Arrived" no longer risks double-counting rider earnings (side effects moved out of React state updaters).
  - Toasts for favourites / sold-out toggles no longer fire twice.
  - Basket item keys no longer mutate add-on state while sorting.
  - Paying for an escrow item from the wallet now appears in wallet history.
  - Clipboard copy works on HTTP and older Android browsers, and says so when it fails.

## Deploy

`.github/workflows/ci.yml` builds every push and pull request. On `main` it also publishes to GitHub Pages — turn it on in **Settings → Pages → Source: GitHub Actions**.
