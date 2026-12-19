# Shoe Bazar BD 👟

A complete, professional e-commerce storefront for shoes in Bangladesh — built with
vanilla HTML, CSS and JavaScript. No external images, fonts or libraries; all shoe
artwork is drawn with inline SVG and the site works fully offline once loaded.

**Created by Syed Amin Hussain** — Inventory Executive | Digital Marketing Specialist.

## Features

- **64 products** across 8 brands (Nike, Adidas, Puma, Bata, Apex, Lotto, Reebok,
  New Balance) and 6 categories (Running, Sneakers, Formal, Sports/Football,
  Sandals, Boots), with realistic model names and BDT prices (৳ format),
  old-price discounts, ratings, colour variants and New/Hot/Offer badges.
- **Sporty bold design** — ink black + volt green + orange, animated hero with a
  floating shoe, brand marquee, hover animations on every product card.
- **Shopping tools** — live search, category chips + nav, brand filter, sorting
  (Popularity, Price Low→High, Price High→Low, Top Rated), wishlist with hearts.
- **Quick view** — big shoe artwork, required size selection (UK 39–45),
  quantity picker, Add to Cart / Buy Now.
- **Cart drawer** — quantity +/−, remove, subtotal, delivery fee
  (Dhaka ৳60, free over ৳3,000), total. Cart & wishlist persist in `localStorage`.
- **Checkout** — name / BD mobile / address validation, Cash on Delivery or bKash,
  order success screen with generated Order ID.
- **Fully responsive** — mobile, tablet and desktop layouts, sticky header with
  search and cart count badge, toast notifications, keyboard Esc to close dialogs.
- Creator badge with photo (`img/creator.svg`) in the promo section and footer.

## Run locally

Just open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy (GitHub Pages)

Push this folder to its own GitHub repository, then enable
**Settings → Pages → Deploy from branch → main / (root)**.
All paths are relative, so it works under any repo name.

## Structure

```
index.html      Page markup (header, hero, shop, footer, modals, cart drawer)
css/style.css   Sporty theme, animations, responsive layout
js/app.js       Product catalogue (64 items), filters, cart, checkout logic
img/creator.svg Creator photo badge
```

> Demo storefront project — product names/prices are illustrative for portfolio use.
