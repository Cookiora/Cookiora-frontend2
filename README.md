# Cookiora

The website for Cookiora, a pink, bow-tied café at 1, Old Quarry Road, Mount Lavinia. It has a menu with prices, a cart, a checkout for pickup or delivery within Colombo, and an enquiry form for celebrations and bulk orders.

Built with Next.js (App Router, Cache Components), React, Tailwind CSS v4 and shadcn/ui.

## Frontend only

There is no database, email service or analytics:

- **Checkout** is a demo. The `placeOrder` Server Action checks the order with Zod, prices it from the menu, and returns an order number. Nothing is stored or sent, and the card fields are never read.
- **Celebration enquiries** are checked the same way by `submitInquiry`, then go nowhere.
- **The cart** is kept in the visitor's browser (`localStorage`, key `cookiora-cart`).
- **Fonts** are self-hosted through `next/font`.

To receive real orders or enquiries, connect a service inside `src/lib/actions/orders.ts`.

## Scripts

```bash
npm run dev        # http://localhost:3000
npm run build
npm run start
npm run lint
npx tsc --noEmit
```

## Where things live

| Path | What |
| --- | --- |
| `src/app/` | Routes: `/`, `/menu`, `/checkout`, `/celebrations`, `/order-confirmed` |
| `src/components/{atoms,molecules,organisms}/` | Site components, imported from `@/components` |
| `src/components/ui/` | shadcn/ui components (managed by the shadcn CLI) |
| `src/lib/menu.ts` | The menu: categories, products and prices (LKR) |
| `src/lib/pricing.ts` | Delivery fee (Rs. 400) and totals |
| `src/lib/site.ts` | Address, opening hours, Instagram and Maps links |
| `src/lib/schemas.ts` | Zod schemas for the order and enquiry forms |
| `src/lib/actions/orders.ts` | Server Actions for checkout and enquiries |
| `src/lib/cart/` | Cart state and browser storage |
| `src/app/globals.css` | Colours, fonts, shadows and the scallop/dotted patterns |

## Images

Photos are in `public/images/` as `.webp`.

- **Products:** each file is named after its product id in `src/lib/menu.ts`, for example `og-cookie.webp`.
- **Other pages:** `hero-boxes.webp`, `story-bake.webp`, `story-cafe.webp` and `celebration.webp`.

To add a product, add an entry to `src/lib/menu.ts` and a matching image.
