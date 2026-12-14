<div align="center">

<a href="https://techgear-one.vercel.app"><img src="docs/readme/hero-techgear.svg" alt="Novagear — precision gear for players and makers" width="100%"></a>

# ⚡ TECHGEAR · NOVAGEAR

### Precision gear for players & makers — a storefront that moves like the gear it sells.

*Eight devices. Three worlds. One cart that remembers you.*

[![Next.js](https://img.shields.io/badge/Next.js-16.2-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Zustand](https://img.shields.io/badge/Zustand-persisted_cart-443E38)](https://zustand.docs.pmnd.rs)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-0055FF?logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Live](https://img.shields.io/badge/live-Vercel-000000?logo=vercel&logoColor=white)](https://techgear-one.vercel.app)

| 🖱️ 8 devices | 🎮 3 categories | ⚡ 27,000 DPI flagship | 🛒 Persisted cart | 🚚 Free shipping > $150 |
|:---:|:---:|:---:|:---:|:---:|
| mice to pen displays | Gaming · Creative · Office | VIPER X2, 58 g | Zustand + localStorage | $12 under the threshold |

## [▶ Shop the live store](https://techgear-one.vercel.app)

[**First 60 seconds**](#-your-first-60-seconds) · [**The collection**](#-the-collection) · [**How it works**](#-how-it-works) · [**Quickstart**](#-quickstart) · [**Limitations**](#-honest-limitations)

<img src="docs/readme/proof-strip.svg" alt="8 devices, 3 categories, Next.js 16.2, React 19.2, Zustand cart, Framer Motion" width="100%">

</div>

---

## ⏱ Your first 60 seconds

1. **Land on the VIPER X2** — a 27,000 DPI, 58-gram wireless strike mouse floating over a grid, ghost word behind it, $129 against a struck-through $159.
2. **Hit "Shop the collection"** and filter by *Gaming*, *Creative Design* or *Office & Everyday* — the grid reshuffles with spring physics, and the filter lives in the URL (`/products?category=gaming`), so it's shareable.
3. **Search "keyboard"** — FORGE K1 and SLATE K4 remain; everything else animates out.
4. **Add the AEGIS H9 headset** — the cart badge pops. Refresh the page: your cart is still there, persisted by Zustand.
5. **Check out** — quantity steppers, line totals, free shipping once you cross $150, and an "Order confirmed" moment. (Simulated — see limitations.)

<img src="docs/readme/shopping-story.svg" alt="Browse, filter and search, add to cart, place order" width="100%">

## 🛍️ The collection

| Device | World | The pitch | Price |
|---|---|---|---:|
| 🖱️ **VIPER X2** | Gaming | 27K DPI wireless strike mouse · 58 g · 95 hrs · optical 80M clicks | $129 ~~$159~~ |
| ⌨️ **FORGE K1** | Gaming | Hot-swap mechanical keyboard · 75% · CNC aluminum · 2.4GHz/BT/USB-C | $189 |
| 🎧 **AEGIS H9** | Gaming | Spatial audio pro headset · 50mm graphene · 360° spatial · AI noise gate | $149 ~~$179~~ |
| 🎨 **CANVAS T7** | Creative | 16-inch pressure pen display · 16,384 levels · 140% sRGB · <2ms | $599 ~~$699~~ |
| 📷 **ORBIT CAM** | Creative | 4K studio streaming camera · 4K/60 · f/1.8 · AI auto-track | $219 |
| 🔋 **HALO PAD** | Office | Tri-zone wireless charging deck · 3 zones · 15W max | $79 |
| 🖱️ **DRIFT M3** | Office | Silent everyday mouse · <35 dB clicks · 6-month battery | $49 |
| ⌨️ **SLATE K4** | Office | Low-profile whisper keyboard · 18mm · 3-month battery | $89 ~~$109~~ |

Every product carries ratings, review counts, badges (*New*, *Best seller*, *Pro*), four spec rows and a gradient colorway that renders its device art in pure CSS/SVG — no product photography anywhere.

<img src="docs/readme/divider.svg" alt="Browse, add, checkout" width="100%">

## 🧬 How it works

```mermaid
flowchart LR
    H[Home: Hero · Categories<br/>Featured · Services · Brands · Contact] --> P["/products<br/>filter + search"]
    P --> C[ProductCard<br/>specs · rating · add]
    C --> Z[(Zustand cart store<br/>persisted to localStorage)]
    Z --> V["/cart<br/>steppers · totals · shipping"]
    V --> O[Order confirmed<br/>simulated checkout]
```

- **Catalog as data** (`src/lib/products.ts`) — eight typed products with specs, colorways, badges and ratings; category labels drive the filter chips.
- **Explorer** (`ProductsExplorer`) — category filter synced to the URL query, live text search over name + tagline, `AnimatePresence` layout animations as the grid reshuffles, and an honest empty state.
- **Cart** (`src/lib/cart-store.ts`) — a Zustand store with `persist` middleware (`novagear-cart` in localStorage): add, remove, set quantity, clear, subtotal helpers. The header badge and cart page read the same store.
- **Device art** (`DeviceArt`) — each product's gradient colorway renders its mouse/keyboard/headset/pad/tablet/camera illustration in code, so the store ships zero product images.
- **Motion everywhere** — Framer Motion hero entrance, floating flagship, layout-animated grids and cart lines; Lucide icons throughout; CSS Modules per component.
- **Contact section** — Formik + Yup validated form on the home page.

## 🚀 Quickstart

```bash
npm install
npm run dev        # → http://localhost:3000
```

```bash
npm run build      # production build
npm run start      # serve the build
npm run lint       # ESLint (eslint-config-next)
```

Stack, exactly as pinned: **Next.js 16.2.10 · React 19.2.4 · TypeScript 5 · Zustand 5.0.14 · Framer Motion 12.42.2 · Formik 2.4.9 · Yup 1.7.1 · Lucide React 1.25.0**. Deployed on Vercel.

## 🗂 Architecture

```
src/
  app/            routes: / (home) · /products · /cart, layout, globals
  components/
    home/         Hero · Category · Featured · Services · Brands · Contact
    products/     ProductsExplorer (filter + search + animated grid)
    cart/         CartView (steppers, totals, simulated checkout)
    ProductCard/  DeviceArt/  Header/  Footer/  SiteRail/
  lib/
    products.ts   the 8-device typed catalog
    cart-store.ts Zustand persisted cart
```

## ⚠️ Honest limitations

- **Checkout is simulated** — "Place order" shows a confirmation; there is no payment, backend, or order persistence. The confirmation-email line is copy, not a sent email.
- **Catalog is hard-coded** — eight fictional Novagear products in a TypeScript file; ratings/review counts are seed data, not real reviews.
- **No tests** — Playwright is in devDependencies but no test suite exists in the repo, so no test claim is made.
- **No product detail pages** — cards add straight to cart; specs live on the card.
- **No license file** — default copyright applies; none is invented here.

## 🗺 Roadmap

- Product detail pages with full spec sheets
- Real checkout + order history
- Playwright journeys for filter → cart → checkout
- Search across specs, sort by price/rating

---

<div align="center">

**Eight devices. Three worlds. One cart that remembers you.**

[▶ techgear-one.vercel.app](https://techgear-one.vercel.app)

</div>
