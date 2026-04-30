# Manoj Fashion · React E-Commerce Site

A modern, multi-page React e-commerce website for **Manoj Fashion** — a churidar and nighty boutique on Avenue Road, Bangalore. Built with **Vite + React + React Router**.

---

## ✨ Features

- 🏠 **8 Pages** — Home, Shop, Product Detail, Cart, Checkout, Account, About, Contact
- 🔍 **Smart Search** — Multi-word search across name, category, description, tags
- 🏷️ **Filters** — Category + Price Range with live counts
- 🔢 **Sort Options** — 5 sort modes (price, discount, name)
- 🛒 **Cart** — Persistent cart with drawer + dedicated page
- 💵 **Checkout** — COD form + WhatsApp ordering
- 👤 **User Accounts** — Sign up, sign in, order history (demo via localStorage)
- 📱 **Fully Responsive** — Beautiful on mobile, tablet, desktop
- ⚡ **Fast** — Vite for instant hot-reload, optimized React rendering

---

## 🚀 Quick Start

```bash
# 1. Install dependencies (only the first time)
npm install

# 2. Start the dev server
npm run dev
# → opens http://localhost:3000

# 3. Build for production
npm run build
# → creates dist/ folder ready for hosting
```

---

## 📂 Project Structure

```
manoj-fashion/
├── package.json
├── vite.config.js
├── index.html              ← Vite entry
├── src/
│   ├── main.jsx            ← React entry, providers, router
│   ├── App.jsx             ← Routes + global layout
│   │
│   ├── data/
│   │   └── products.js     ← All products, reviews, shop info
│   │
│   ├── context/
│   │   ├── CartContext.jsx ← Cart state (shared everywhere)
│   │   └── AuthContext.jsx ← User auth + orders
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── ProductCard.jsx
│   │   ├── CartDrawer.jsx
│   │   ├── WhatsAppFAB.jsx
│   │   └── Toast.jsx
│   │
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── ShopPage.jsx
│   │   ├── ProductPage.jsx
│   │   ├── CartPage.jsx
│   │   ├── CheckoutPage.jsx
│   │   ├── AccountPage.jsx
│   │   ├── AboutPage.jsx
│   │   └── ContactPage.jsx
│   │
│   ├── styles/
│   │   └── global.css      ← All design tokens, layouts, responsive rules
│   │
│   └── utils/
│       └── helpers.js      ← SVG generation, WhatsApp helpers, sort, format
└── dist/                   ← Production build output (after `npm run build`)
```

---

## 🛠️ Customization

### Add/edit products
Edit `src/data/products.js` — the `PRODUCTS` array. Each product has:
```js
{
  id: 13,
  name: "Pastel Pink Daily Nighty",
  cat: "Nighty",        // "Churidar" | "Nighty" | "Combo"
  price: 499,
  original: 699,         // optional, for showing discount
  tag: "NEW",            // optional: "NEW" | "SALE" | "BESTSELLER" | "PREMIUM" | "COMBO"
  colors: ["#f7c8d4", "#fff8ec"],  // for SVG illustration
  desc: "Soft pastel pink cotton nighty..."
}
```

### Add real product photos
Replace the auto-generated SVGs by adding an `image` field:
```js
{
  id: 1,
  name: "...",
  image: "/images/product-1.jpg",  // put image in public/images/
  ...
}
```
Then update `ProductCard.jsx` and `ProductPage.jsx` to use `<img>` if `product.image` exists.

### Change shop details
Edit the `SHOP` object in `src/data/products.js`:
```js
export const SHOP = {
  name: 'Manoj Fashion',
  whatsapp: '917795799503',
  email: 'hjain4358@gmail.com',
  ...
}
```

### Adjust colors/branding
All design tokens are in `src/styles/global.css` at the top:
```css
:root {
  --rose: #d63384;
  --saffron: #ff7a1a;
  --ink: #1a0f0a;
  ...
}
```

---

## 🌐 Deployment

### Netlify (Easiest)
1. Run `npm run build`
2. Go to https://app.netlify.com/drop
3. Drag the `dist/` folder onto the page
4. Done! You'll get a live URL like `manojfashion.netlify.app`

### Vercel
1. Push to GitHub
2. Connect repo at https://vercel.com
3. Auto-deploys on every push

### Configuration for SPA routing
Both Netlify and Vercel auto-handle SPA routing, but if you see 404s on direct URL access:
- **Netlify:** Add a `_redirects` file in `public/`:
  ```
  /*    /index.html   200
  ```
- **Vercel:** Add `vercel.json` in root:
  ```json
  { "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
  ```

---

## 💾 Data Storage

This app uses **localStorage** (browser storage) for:
- Shopping cart (`mf_cart`)
- User session (`mf_user`)
- Order history (`mf_orders`)

This means data persists across page refreshes BUT only on the same device/browser. For a real backend with cross-device sync, see the Firebase setup we've prepared earlier.

---

## 📞 Support

- **WhatsApp:** +91 77957 99503
- **Email:** hjain4358@gmail.com
- **Address:** Manoj Fashion, 518/4 Ambika Building, Avenue Road Cross, Bangalore - 560002

---

**Made with ♥ in Bangalore**
