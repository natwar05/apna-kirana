# Apna Kirana · अपना किराना

**A neighbourhood grocery storefront for Bhopal, designed and built by [Natwar](https://github.com/natwar05).**

**Live storefront:** [apna-kirana-three.vercel.app](https://apna-kirana-three.vercel.app)

Apna Kirana is a responsive, single-page Indian grocery shopping experience. It brings familiar kirana shopping details—pack sizes, MRP, savings, delivery slots, and a clear bill—into a lightweight storefront that runs directly in a browser.

> **Demo project:** checkout is simulated. It does not send orders to a shop, collect payment, or contact a delivery service.

## What the project does

- Shows 24 everyday products across six grocery categories, with inline SVG artwork and pack-size pricing.
- Lets shoppers search English, Hindi, and common Hinglish product names, or start from quick-search chips.
- Switches the storefront between English and Hindi (Devanagari).
- Filters by category and deals, and sorts by price or discount.
- Adds items by pack size, keeps a live cart, and saves cart, language, PIN code, and demo order history in browser `localStorage`.
- Accepts a six-digit Indian PIN code and shows the demo delivery window and fee threshold.
- Adds a starter monthly ration bundle in one click.
- Calculates MRP, product savings, coupon savings, delivery fee, and amount due. Demo coupon codes are `RASHAN50` and `FIRST10`.
- Collects simulated delivery and payment preferences, validates the demo checkout, and creates a printable, shareable receipt.
- Uses inline SVG and system font fallbacks, with no runtime framework, dependency install, image host, or backend.

## See it running

Open [`index.html`](./index.html) in a modern browser. There is no build step or package installation.

For a local HTTP server, use any static file server. For example, with Node.js available:

```bash
npx serve .
```

Then open the local URL printed by the server. Clipboard access is browser restricted and works best on `localhost` or HTTPS; the rest of the storefront is client-side.

## Project files

| File | Responsibility |
| --- | --- |
| [`index.html`](./index.html) | Semantic page structure, dialogs, cart drawer, checkout form, and receipt host. |
| [`styles.css`](./styles.css) | Color tokens, responsive layouts, focus styles, reduced-motion support, and print rules. |
| [`script.js`](./script.js) | Product and language data, rendering, filtering, cart and bill calculations, persistence, validation, and checkout flow. |
| [`vercel.json`](./vercel.json) | Static Vercel project settings. |

## How the code is organised

The page is intentionally built with browser-native HTML, CSS, and JavaScript so it is easy to inspect and change without a framework or build system.

### Catalog and variants

The `products` array in `script.js` is the source of truth. Each product has an ID, English and Hindi names, a brand, category, search terms, and variants. Each variant is stored as `[pack label, MRP, selling price]`. The UI derives discount percentages, product cards, and cart line totals from these values.

The six category records live next to the catalog. Add or edit product content there; the catalog and filters are rendered from the data rather than duplicated in the HTML.

### Language

The `i18n` dictionary stores interface strings for English (`en`) and Hindi (`hi`). Product records separately keep both names, so the language switch can change product presentation without translating brand names or pack weights. New interface text should be added to both dictionaries.

### Cart and totals

Cart entries use the product ID, variant index, and quantity. Quantities are capped at ten per variant. The displayed bill uses selling prices for amount due and compares them with MRP for product savings. Delivery costs ₹29 below ₹499 and is free from ₹499. Listed prices include GST; GST is shown as an included-price note and is not added again.

`RASHAN50` removes ₹50 when the merchandise subtotal is at least ₹599. `FIRST10` removes 10% up to ₹100. These are demonstration rules, implemented in the browser.

### Browser storage

The storefront uses these keys:

| Key | Stored value |
| --- | --- |
| `apnaKiranaCart` | Product IDs, variant indexes, and quantities. |
| `apnaKiranaLanguage` | `en` or `hi`. |
| `apnaKiranaPin` | The shopper-entered PIN code. |
| `apnaKiranaOrders` | Demo order receipts created in this browser. |

Storage is local to the browser profile and device. Clearing browser data removes it.

## Accessibility and responsive behaviour

- Semantic landmarks and a skip link support keyboard navigation.
- Buttons and form controls have visible focus styling; dialogs have labels and accessible close controls.
- Search, PIN, mobile number, and UPI demo ID inputs use appropriate input modes and validation.
- The product grid is two columns on phones, three on tablet-sized layouts, and four on desktop. A sticky mobile cart bar keeps the running total in reach.
- Reduced-motion preferences and print output have dedicated styles.

## Deploy to Vercel

This is a static site. Connect the GitHub repository to Vercel and deploy the repository root; no build command, output directory, environment variable, or install command is required. The included `vercel.json` keeps the project on Vercel's static/Other path.

After the first deployment, Vercel can make a preview deployment for each branch or pull request and update production from the configured production branch.

## Contributing

Natwar is the project creator and maintainer. If you spot a bug or have an improvement, open an issue with:

1. What you expected to happen.
2. What happened instead.
3. Browser and screen size, plus steps to reproduce.

For a proposed change, keep the project dependency-free unless there is a clear reason to change that constraint. Keep interface strings in both languages, use semantic controls, and preserve keyboard and mobile use. Open a pull request with a short explanation and screenshots for visual changes.

## Current scope and next steps

This repository is a polished front-end demo rather than a live commerce system. It has no inventory feed, server-side order storage, real delivery availability, user accounts, or payment integration. Those capabilities would need a backend and appropriate service integrations before real orders could be accepted.

Possible next steps for the project include:

- Add a real catalog and availability source.
- Add a backend order API and secure customer data handling.
- Add real delivery-slot availability by PIN code.
- Add a payment provider integration and a production checkout flow.
- Add automated browser and accessibility checks as the feature set grows.

## License

Released under the [MIT License](./LICENSE). Copyright © 2026 Natwar.

