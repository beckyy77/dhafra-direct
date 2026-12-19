# Dhafra Direct

**Keep the festival in Al Dhafra all year.**

Dhafra Direct is a free, mobile-first web app for the people of Al Dhafra. A family farm, honey producer, home kitchen, craft maker or young local guide creates a bilingual mini-shop in about 60 seconds, prints a QR stall card, and takes repeat orders on WhatsApp long after the visitors go home. A local directory and an off-season weekend planner then bring those visitors back.

Built for the **Tatweer Hackathon, Edition 2, Al Dhafra (Abu Dhabi), Track 2: Community.**

### ▶ Live demo: **https://beckyy77.github.io/dhafra-direct/**

Works on any phone browser. No install, no account. Tap **العربية** for Arabic.

### 🎬 Demo video (68 s): **https://beckyy77.github.io/dhafra-direct/demo.webm**

A screen recording of the live app on a phone-sized screen: a seller creates a shop and QR card, a customer orders, then the directory, planner and Arabic. WhatsApp cannot run in the recording browser, so the order step shows the exact message the order link opens in WhatsApp.

> **About the demo data:** Seeded seller profiles are a simulation using real Al Dhafra towns and coordinates; any shop created in the Sell tab is live and shareable.

## Test it in 60 seconds

1. Open the live demo on your phone and tap **Sell**.
2. Tap **✨ Fill with an example**, then **Create my mini-shop & QR**. Your shop is ready, saved on this phone and shareable by link or QR.
3. Tap **⬇ Download PNG** to get the printable stall card, or scan its QR with another phone. The shop opens there too.
4. Tap **Open mini-shop**, add a few items with **+**, and tap **Order via WhatsApp**. WhatsApp opens with the order and the AED total already written.
5. Tap **Directory**: your shop is at the top, with no Demo badge. Then tap **Plan** to see it offered as a local host.

## User testing (Milestone 3)

Two real people outside the project tested the live demo:

1. **Fashion designer** (potential seller, non-technical). Created a home-kitchen shop with guidance and placed an order; it arrived on the seller's WhatsApp with the correct items and total (AED 50). *Worked well:* setting up the mini-shop and getting the QR code. *Could improve:* she created the shop and then ordered from it herself, so it was not clear when she was the seller and when the customer.
2. **Receptionist** (customer, on her own). Opened a seller's shared shop link and ordered 2 x Sidr honey; the order arrived on the seller's WhatsApp with the correct total (AED 240). *Worked well:* the shop was clear, products easy to see, ordering easy, and it shows which shops are real and which are demo. *Could improve:* with only 2 products the shop looks thin for a real shop.

**What changed after testing**

- Roles are now obvious: your own shop shows a "Seller view" note saying orders arrive on your WhatsApp, the Sell form asks for "your own WhatsApp number", and the success screen says the shop is saved on this phone and shared by link or QR.

## Changes since Milestone 3

- **More products:** sellers can list up to 8 products (was 4), the form suggests listing 4 or more, and it warns before a shop's QR code gets too dense to scan. This answers tester 2, who said a 2-product shop looked thin.
- **Clearer WhatsApp orders:** each line shows quantity, price each and line total, then the AED total.
- **Add to Home Screen:** after creating a shop, sellers can install Dhafra Direct like an app (Android button, iPhone steps).
- **Demo shops are safe to try:** they no longer send orders to, or print, placeholder numbers; WhatsApp asks who to send to, so visitors can try an order on themselves.
- **Fixes from an outside review of the live app:** phone numbers and prices typed with an Arabic keyboard (٠٥٠ …, ٤٠) are accepted; every shop link in the app is the shareable one, so a link copied from the address bar works on any phone; shop links show a preview in WhatsApp; a few phone tap targets got bigger; and one product photo was replaced.
- **Honest limits:** a new "Limits and next steps" section below.
- **Demo video** linked at the top of this README.

---

## The problem

Every year hundreds of thousands of visitors come to Al Dhafra: the Liwa International Festival 2026 alone welcomed more than 700,000 visitors ([WAM](https://www.wam.ae/en/article/bywhjcw-liwa-international-festival-2026-welcomes-over)), and the Liwa Date Festival 2024 welcomed 116,513 ([WAM via Aletihad](https://en.aletihad.ae/news/uae/4503658/20th-liwa-date-festival-welcomes-116-513-visitors)). They buy dates, honey, food and crafts, book desert experiences, and then they leave. Most of the economic value leaves with them: the seller has no way to reach them again, and the visitor has no easy way to order again or to come back outside festival weeks.

## The solution

Three connected tools in one app, with no backend, no accounts and no fees:

| # | Feature | Who it helps | What it does |
|---|---------|--------------|--------------|
| 1 | **60-Second Mini-Shop & QR Stall Card** | Local sellers | One short form (English and Arabic name, category, town, story, WhatsApp, up to 8 products with AED prices and an uploaded or built-in sample photo). Instantly creates a live bilingual shop page and a printable "Scan to reorder on WhatsApp" stall card with a real QR code, downloadable as PNG. |
| 2 | **"Beyond Liwa" Directory & WhatsApp Reorder Hub** | Visitors | Search and filter by category and Al Dhafra town, open each seller's town in Google Maps, save favourites, pick items and quantities, and tap **Order via WhatsApp** to send a pre-filled order with the AED total. New mini-shops appear here automatically. |
| 3 | **Off-Season Weekend Planner** | Visitors and local hosts | Choose 1 or 2 days, a vibe and a group. Get an itinerary built on real Al Dhafra places, each with an **Open in Google Maps** link, with matching local sellers and youth guides at every stop and one-tap WhatsApp booking. |
| 4 | **Impact & Judge View** | Judges and partners | Who gains and how, the scan-to-reorder journey, and a live **Local Value Kept in Al Dhafra** calculator. |

### Who in Al Dhafra gains

- **Farm families and date growers** sell dates, syrup and farm visits directly all year.
- **Home kitchens and women craft makers** get a professional shop and stall card with no website cost and no commission.
- **Young local guides** get booked for stargazing, dune walks, kayaking and island trips.
- **The towns** (Liwa, Madinat Zayed, Mirfa, Ghayathi, Dalma Island, Sila) see visitors return in the quiet months.

### How a 10-second scan becomes a year of orders

1. A visitor buys at a stall at the Liwa Festival.
2. They scan the QR on the stall card. The seller's mini-shop is now on their phone.
3. Back home, they reorder on WhatsApp, and the message already has the items and AED total.
4. The weekend planner invites them back off-season, straight to local hosts.

### Why not WhatsApp Business or Instagram?

- **Nothing new to set up.** A seller needs only the WhatsApp they already use: no business account, no catalogue to manage, no Instagram page to keep posting on.
- **A printed, bilingual stall card.** The QR on the card holds the whole shop (English and Arabic names, products and AED prices), so a visitor who scans it at a festival stall keeps the shop on their phone and can reorder months later.
- **Orders arrive ready to answer.** The WhatsApp message already lists the items, quantities and AED total, so the seller just confirms.
- **It brings visitors back to the region, not just to one seller.** One Al Dhafra directory and an off-season weekend planner connect local sellers and young guides to visitors outside festival weeks. WhatsApp Business and Instagram work one business at a time.

### Who runs it, what it costs, who benefits

- **Who runs it:** today it is a free static website on GitHub Pages that needs no one to run it day to day. Because it is open source (MIT), a community group, the municipality or a festival organiser could adopt it and print stall cards for local sellers.
- **What it costs:** nothing to run today: no server, no database, no fees for sellers or customers. The only future costs are a short domain of its own (a small yearly fee) and, later, a small shared directory server.
- **Who benefits:** farm families, home kitchens, craft makers and young guides get direct, commission-free orders all year; visitors can reorder and plan return trips; and the Al Dhafra towns keep more of the money visitors spend.

---

## Screenshots

| Home | Create a mini-shop | Stall card (PNG) |
|---|---|---|
| ![Home](docs/screenshots/home.png) | ![Create](docs/screenshots/create.png) | ![Stall card](docs/screenshots/stall-card.png) |

| Directory | Order via WhatsApp | Weekend planner |
|---|---|---|
| ![Directory](docs/screenshots/directory.png) | ![Shop and order](docs/screenshots/shop-order.png) | ![Planner](docs/screenshots/planner.png) |

| Impact calculator | Arabic (RTL) |
|---|---|
| ![Impact](docs/screenshots/impact.png) | ![Arabic](docs/screenshots/arabic.png) |

## Demo flow (2 minutes)

0. Open **https://beckyy77.github.io/dhafra-direct/**.
1. **Sell** tab → tap **Fill with an example** → **Create my mini-shop & QR**. The shop and its stall card appear immediately. Download the PNG.
2. Scan the QR with any phone: the shop opens with all its products, even on a phone that has never used the app.
3. **Directory** → the new shop is listed first, without a Demo badge, next to the simulated sellers. Filter by **Liwa**, search "honey", save a favourite.
4. Open a shop, add items, tap **Order via WhatsApp**: WhatsApp opens with the order and AED total. On a demo shop, WhatsApp asks who to send it to, so you can send the test order to yourself.
5. **Plan** → 2-Day Weekend, Desert & Stargazing, Family. Each stop shows local hosts, including the shop you just created, with a **Book** button, and an **Open in Google Maps** link for the real location.
6. **Impact** → move the sliders to estimate the value kept in Al Dhafra.
7. Tap **العربية** in the header: the whole app switches to Arabic with a right-to-left layout.

## How it works without a server

- **Shops in the link.** A created shop is compressed (lz-string) into its own URL (`#/s/<data>`). The QR code holds that link, so it opens on any phone with no database. Uploaded photos stay on the seller's device and are left out of the link to keep the QR small; visitors see a built-in sample photo instead.
- **localStorage** keeps a seller's shops, favourites and language choice on the device.
- **Hash routing** (`#/directory`, `#/plan`) works on any static host with no rewrite rules.
- **QR and stall card** are generated in the browser (`qrcode` library + canvas), so the PNG is print-ready.
- **Photos are bundled** in `src/assets/photos` (credits in [PHOTO-CREDITS.md](PHOTO-CREDITS.md)), so no image can break and nothing depends on outside hosting.
- **Maps** use plain `https://www.google.com/maps?q=LAT,LNG` links. No API key.
- **WhatsApp** ordering uses standard `https://wa.me/<number>?text=` links. No API key or business account is needed.

No environment variables, paid APIs or accounts are required.

## Tech stack

Vite · React 19 · TypeScript · Tailwind CSS 4 · `qrcode` · `lz-string`

```
src/
  pages/        Home, CreateShop, ShopPage, Directory, Planner, Impact
  components/   Layout (header, bottom nav, language toggle), StallCard, shared UI
  lib/          i18n (EN/AR + RTL), store (localStorage + share links), WhatsApp, photos, router
  data/         seed.ts (8 simulated sellers), planner.ts (itinerary stops), places.ts (real coordinates)
  assets/photos bundled, freely licensed photos
```

## Run it locally

Requires Node.js 20+ (or Bun).

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # static site in dist/
npm run preview    # serve the production build
```

## Deploy (free, static)

The live demo is served by GitHub Pages from the `gh-pages` branch, which holds only the built site:

```bash
npm run deploy     # builds, then publishes dist/ to the gh-pages branch
```

The `dist/` folder is a plain static site (`base: './'`, hash routing), so it also works on Netlify or Vercel (build command `npm run build`, output directory `dist`).

## Limits and next steps

- **Each shop lives in its link and on the seller's phone.** There is no server, no account and nothing personal stored centrally. The printed stall card is the backup: opening its link on a new phone brings the shop back.
- **No editing yet.** Changing a price means making the shop again, which gives a new link and QR card.
- **The Directory lists only the demo sellers and the shops you have made or opened** on that phone.
- **Seller photos stay on the seller's phone**; customers see a built-in sample photo.
- **Next:** a shared online directory with seller approval, an "Edit my shop" button, and short links on a dedicated domain so printed cards never depend on a GitHub address.

## Notes and honesty

- **Simulated sellers, real places.** Seeded seller profiles are a simulation using real Al Dhafra towns and coordinates; any shop created in the Sell tab is live and shareable. The eight seeded businesses carry a **Demo** badge and placeholder WhatsApp numbers (`+971 50 000 01xx`), ready to be replaced by real Al Dhafra sellers. Because a placeholder could belong to a real person, their order buttons open WhatsApp's own "send to" picker, so visitors can try an order on themselves.
- **Real coordinates.** Every town and planner stop links to Google Maps using coordinates checked against OpenStreetMap:

  | Place | Lat, Lng | Place | Lat, Lng |
  |---|---|---|---|
  | Liwa (Mezaira'a) | 23.1445, 53.7769 | Moreeb Dune | 22.9805, 53.7866 |
  | Madinat Zayed | 23.6520, 53.7047 | Mezaira'a Fort | 23.1389, 53.7805 |
  | Mirfa | 24.0962, 53.4871 | Qasr Al Sarab | 22.9003, 54.3363 |
  | Ghayathi | 23.8789, 52.7701 | Mirfa Public Beach | 24.1023, 53.4845 |
  | Dalma Island | 24.4742, 52.3167 | Jebel Dhanna | 24.1698, 52.6282 |
  | Sila | 24.0696, 51.7530 | Dalma Museum | 24.4822, 52.3046 |

  The Mirfa mangrove kayak stop links to Mirfa Public Beach and the Dalma ferry stop links to Jebel Dhanna, because there is no exact public map point for the launch spot or the pier. Al Qua'a is not included because it is in the Al Ain region, not Al Dhafra.
- **Photos** are freely licensed images from Wikimedia Commons, credited in [PHOTO-CREDITS.md](PHOTO-CREDITS.md). They illustrate the products and places in general; they are not photos of the simulated businesses.
- Travel times are approximate; check ferry times to Dalma before travelling.
- The impact calculator is an illustrative estimate from the user's inputs, not a forecast.

## Licence

[MIT](LICENSE). Any Al Dhafra community group, school or municipality is free to run and adapt it.
