# Dhafra Direct

**Keep the festival in Al Dhafra all year.**

Dhafra Direct is a free, mobile-first web app for the people of Al Dhafra. A family farm, honey producer, home kitchen, craft maker or young local guide creates a bilingual mini-shop in about 60 seconds, prints a QR stall card, and takes repeat orders on WhatsApp long after the visitors go home. A local directory and an off-season weekend planner then bring those visitors back.

Built for the **Tatweer Hackathon, Edition 2, Al Dhafra (Abu Dhabi), Track 2: Community.**

---

## The problem

Every year hundreds of thousands of visitors come to Al Dhafra, especially for the Liwa Festival. They buy dates, honey, food and crafts, book desert experiences, and then they leave. Most of the economic value leaves with them: the seller has no way to reach them again, and the visitor has no easy way to order again or to come back outside festival weeks.

## The solution

Three connected tools in one app, with no backend, no accounts and no fees:

| # | Feature | Who it helps | What it does |
|---|---------|--------------|--------------|
| 1 | **60-Second Mini-Shop & QR Stall Card** | Local sellers | One short form (English and Arabic name, category, town, story, WhatsApp, up to 4 products with AED prices and a photo or built-in sample art). Instantly creates a live bilingual shop page and a printable "Scan to reorder on WhatsApp" stall card with a real QR code, downloadable as PNG. |
| 2 | **"Beyond Liwa" Directory & WhatsApp Reorder Hub** | Visitors | Search and filter by category and Al Dhafra town, save favourites, pick items and quantities, and tap **Order via WhatsApp** to send a pre-filled order with the AED total. New mini-shops appear here automatically. |
| 3 | **Off-Season Weekend Planner** | Visitors and local hosts | Choose 1 or 2 days, a vibe and a group. Get an itinerary built on real Al Dhafra places, with matching local sellers and youth guides at every stop and one-tap WhatsApp booking. |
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

1. **Sell** tab → tap **Fill with an example** → **Create my mini-shop & QR**. The shop and its stall card appear immediately. Download the PNG.
2. Scan the QR with any phone: the shop opens with all its products, even on a phone that has never used the app.
3. **Directory** → the new shop is listed next to the demo sellers. Filter by **Liwa**, search "honey", save a favourite.
4. Open a shop, add items, tap **Order via WhatsApp**: WhatsApp opens with the order and AED total.
5. **Plan** → 2-Day Weekend, Desert & Stargazing, Family. Each stop shows local hosts, including the shop you just created, with a **Book** button.
6. **Impact** → move the sliders to estimate the value kept in Al Dhafra.
7. Tap **العربية** in the header: the whole app switches to Arabic with a right-to-left layout.

## How it works without a server

- **Shops in the link.** A created shop is compressed (lz-string) into its own URL (`#/s/<data>`). The QR code holds that link, so it opens on any phone with no database. Photos stay on the seller's device and are left out of the link to keep the QR small; visitors see the built-in illustration instead.
- **localStorage** keeps a seller's shops, favourites and language choice on the device.
- **Hash routing** (`#/directory`, `#/plan`) works on any static host with no rewrite rules.
- **QR and stall card** are generated in the browser (`qrcode` library + canvas), so the PNG is print-ready.
- **WhatsApp** ordering uses standard `https://wa.me/<number>?text=` links. No API key or business account is needed.

No environment variables, paid APIs or accounts are required.

## Tech stack

Vite · React 19 · TypeScript · Tailwind CSS 4 · `qrcode` · `lz-string`

```
src/
  pages/        Home, CreateShop, ShopPage, Directory, Planner, Impact
  components/   Layout (header, bottom nav, language toggle), StallCard, shared UI
  lib/          i18n (EN/AR + RTL), store (localStorage + share links), WhatsApp, art, router
  data/         seed.ts (8 demo sellers), planner.ts (itinerary stops)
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

The `dist/` folder is a plain static site (`base: './'`), so it works anywhere:

- **Netlify / Vercel:** build command `npm run build`, output directory `dist`.
- **GitHub Pages:** publish the contents of `dist/` (for example with the `actions/deploy-pages` workflow).

## Notes and honesty

- The eight directory entries marked **Demo example** are fictional sample businesses with placeholder WhatsApp numbers. They show how the directory works and are ready to be replaced by real Al Dhafra sellers.
- Itinerary places (Moreeb Dune, Liwa Oasis, Mezaira'a Fort, Mirfa, Dalma Island, Madinat Zayed, Sila) are real. Travel times are approximate; ferry times to Dalma should be checked before travelling.
- The impact calculator is an illustrative estimate from the user's inputs, not a forecast.

## Licence

[MIT](LICENSE). Any Al Dhafra community group, school or municipality is free to run and adapt it.
