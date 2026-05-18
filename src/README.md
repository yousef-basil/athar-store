# KÄLLA &mdash; Slow Design Collective

An ultra-premium, highly responsive, and handcrafted React e-commerce marketplace dedicated to slow-design, boutique objects, and unhurried artisanal craftsmanship. 

This application is custom-tailored to depart entirely from generic, predictably designed "AI-generated" templates by using a warm, tactile, print-editorial visual identity, custom typography, organic grid layouts, and advanced micro-interactions.

---

## 🎨 Design Systems & Anti-AI Branding

To guarantee a completely bespoke, human-designed aesthetic, **KÄLLA** implements:
1. **Editorial Typography Hierarchy:** Integrates `Plus Jakarta Sans` for geometric precision, `Playfair Display` (Italian Serif) for large-scale editorial headings, and `Cairo` for fluent RTL support.
2. **Warm Tactile Canvas:** Replaces cold cyber-gradients with an organic alabaster/warm cream background (`#FAF9F5`), thin graphite borders (`#E5E2DA`), and warm earthy clay/brassed gold accents.
3. **Organic Film Noise:** A custom low-opacity digital noise texture overlay (`noise-overlay`) to give the website a print-like, textured feel.
4. **Dynamic Image Swap Storefront:** Hovering over product catalog cards swaps the main display for alternative gallery angles, mimicking a living physical boutique.
5. **Slow Design Manifesto:** A prominent, narrative-driven editorial section emphasizing micro-batching, unhurried production, and organic irregularities.

---

## ⚡ Interactive Premium Features

*   **Integrated Router Syncing:** All filters (disciplines, search queries, price ranges, sorting preferences) are bidirectionally synced with the URL query parameters. Filters can be bookmarked or shared directly.
*   **Reactive Cart & Stock Safeguards:** Prevents adding quantities beyond the real-time stock limits (configured dynamically per product).
*   **Fully Functional Local Reviews Engine:** Collector comments are displayed with stars and timestamps. Users can dynamically register new reviews which render instantly in the DOM.
*   **Atelier Coupon System:** Applying the secret promo code `SLOWDESIGN` in the shopping bag triggers a verified **15% discount** off the subtotal with real-time feedback.
*   **Printable Physical Receipts:** Submitting the checkout form triggers a 2-second mock payment vault encryption before allocating a unique batch ID (`KL-XXXXXX`) and generating a full print-style digital receipt with a functional `Print Hardcopy` command.

---

## 🛠️ Technical Architecture

*   **Core:** React 19 (Functional Components, Hooks, Context API)
*   **Routing:** React Router v6
*   **Styling:** Tailwind CSS v4 (Integrated via `@tailwindcss/vite` plugin with custom CSS variables inside `@theme`)
*   **Icons:** Lucide React
*   **Persistence:** `localStorage` for cart items and transaction history

---

## 📂 Project Structure

```bash
/src
  ├── /components        # Reusable, isolated UI blocks
  │     ├── Header.jsx        # Navigation, Search input, cart counter drawer
  │     ├── Footer.jsx        # Editorial footer and newsletter subscription form
  │     └── ProductCard.jsx   # Product card displaying image-swaps and slide-up quick add
  ├── /context           # State managers
  │     └── CartContext.jsx   # Context API for local-storage persistent shopping cart
  ├── /data              # Mock Databases
  │     └── products.js       # Curated 20 boutique items, reviews, specs, categories
  ├── /pages             # Route Layout views
  │     ├── Home.jsx          # Hero display, collections grid, manifesto
  │     ├── Products.jsx      # Filterable archive catalog with advanced sidebar controls
  │     ├── ProductDetail.jsx # Image selector gallery, dynamic reviews form, and specs
  │     ├── Cart.jsx          # Shopping bag ledger, shipping progress, promo discounts
  │     ├── Checkout.jsx      # Split form checkout with mock payment gate loaders
  │     └── OrderConfirmation.jsx # Success summary, invoice list, and native browser print trigger
  ├── index.css          # Tailwind CSS v4 directives, custom font imports, organic noise overlay
  ├── main.jsx           # App initiator
  └── App.jsx            # Routing and CartProvider wrapper
```

---

## 🚀 Local Deployment Setup

### 1. Install Dependencies
Run the following command in the project root directory:
```bash
npm install
```

### 2. Launch Local Dev Server
Fire up the Vite development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your web browser to explore KÄLLA.

### 3. Build for Production
Generate optimized static production bundles:
```bash
npm run build
```
The compiled output will be generated inside the `/dist` directory.
