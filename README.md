# Whatbytes Store 🛒

A responsive e‑commerce product listing application built with **Next.js 15 (App Router)**, **TypeScript** and **Tailwind CSS**. It features a filterable/searchable product catalogue, dynamic product detail pages and a persistent shopping cart.

## 🔗 Live Demo

> **Live URL:** _add your Vercel deployment URL here after deploying_ &nbsp;→&nbsp; `https://<your-project>.vercel.app`

## ✨ Features

- **Product listing (`/`)**
  - Responsive product grid — **3 columns** on desktop, **2** on tablet, **1** on mobile
  - Sticky header with logo, centred search bar, cart button with a live item **badge** and a profile avatar
  - Branded sidebar with **category** filter (radio) and a **price range** slider
  - Featured product card that spans two columns
  - Footer with quick links and social icons
- **Filtering & search logic**
  - Category, price and search filtering with case‑insensitive string matching
  - **URL‑driven filters** — state lives in the query string, e.g. `?category=electronics&price=0-500&search=camera`
  - Debounced live search from the header
  - Friendly **empty state** when no products match
- **Product detail (`/product/[id]`)**
  - Dynamic routing with `generateStaticParams` (each product is statically generated) and SEO metadata
  - Large image, price, description, category badge, brand info
  - **Quantity selector** with a live subtotal and an *Add to Cart* confirmation
  - Customer **reviews** section and *You may also like* related products
- **Cart (`/cart`)**
  - List of added products with quantity update controls and remove buttons
  - Order summary (subtotal, shipping, total)
  - Empty‑cart state and *Clear cart* action
- **State management & persistence**
  - Cart is managed with the **React Context API**
  - Cart state is **persisted to `localStorage`** and rehydrated on load

## 🧰 Tech Stack

| Concern            | Choice                          |
| ------------------ | ------------------------------- |
| Framework          | Next.js 15 (App Router)         |
| Language           | TypeScript                      |
| Styling            | Tailwind CSS                    |
| Icons              | lucide-react                    |
| State              | React Context + localStorage    |
| Images             | `next/image` (local `public/`)  |
| Deployment         | Vercel                          |

## 📁 Project Structure

```
src/
├── app/                        # App Router routes
│   ├── layout.tsx              # Root layout (Header, Footer, CartProvider)
│   ├── page.tsx                # Home – product listing (reads URL filters)
│   ├── not-found.tsx           # 404 page
│   ├── product/[id]/page.tsx   # Dynamic product detail page
│   └── cart/page.tsx           # Cart page
├── components/
│   ├── layout/                 # Header, Footer, SearchBar, CartButton
│   ├── filters/                # FilterSidebar
│   ├── product/                # ProductCard, ProductGrid, ProductDetail
│   └── ui/                     # StarRating, QuantitySelector
├── context/                    # CartContext (state + localStorage)
├── data/                       # Static product catalogue
├── lib/                        # Filtering / formatting utilities
└── types/                      # Shared TypeScript types
```

## 🚀 Getting Started

**Prerequisites:** Node.js 18.18+ (Node 20/22 recommended).

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
# open http://localhost:3000

# 3. Production build
npm run build
npm run start
```

## 🔎 URL‑based Filtering

Filters are encoded in the query string so views are shareable and bookmarkable:

| Param      | Example                     | Meaning                         |
| ---------- | --------------------------- | ------------------------------- |
| `category` | `?category=electronics`     | Filter by category              |
| `price`    | `?price=0-500`              | Max price (range `min-max`)     |
| `search`   | `?search=camera`            | Text search (name/desc/brand)   |

Example: `/?category=electronics&price=0-500&search=camera`

## ☁️ Deploy to Vercel

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel auto‑detects Next.js — no extra configuration is required.
4. Click **Deploy**, then paste the resulting URL into the **Live Demo** section above.

Alternatively, with the Vercel CLI:

```bash
npm i -g vercel
vercel        # preview deployment
vercel --prod # production deployment
```

## 📝 Notes

- Product imagery is bundled locally in `public/products/` and served through `next/image`, so the app has no external image dependencies.
- No backend/database is required — the catalogue is static and the cart lives entirely on the client.
