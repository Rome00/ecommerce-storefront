# Dealport storefront

Static Nuxt 4 storefront for the ecommerce project. Run npm ci and npm run dev with a current Node LTS. No backend or credentials required. Use npm run typecheck, npm run build, npm run preview and npm run format.

## Design and data

- Layout reference: [Clicon Community template](https://www.figma.com/community/file/1271751279140741643) and [homepage frame](https://www.figma.com/design/XLtfmKkbN5KxUEmm8lco0c/?node-id=305-2004). This is a partial adaptation under the Dealport name. Colors and mobile layouts are approximations.
- app/assets/css/main.css contains Tailwind 4 theme tokens and local Public Sans font imports.
- app/components/ui contains shared primitives, site contains navigation and branding, shop contains catalog and form components.
- app/data/catalog.ts supplies eight sample products. Photos in public/demo are from [DummyJSON](https://dummyjson.com/products), for development. Replace with your own licensed assets before publication.
- Pinia is configured. No stores, API calls, payment processing or persistence yet. Forms are visual examples.

## Routes

Static views: /, /products, /products/[slug], /cart, /checkout, /login, /register, /forgot-password, /reset-password, /verify-email, /track-order, /account, /account/settings. Try /products/iphone-13-pro. Unknown routes use app/error.vue.

Starter shells and empty states: /account/orders, /account/orders/[id], /account/addresses, /account/payment, /account/history, /checkout/success, /track-order-details, /wishlist, /compare, /faq, /about, /support, /blog, /blog/[slug].

For the first API integration, replace catalog data with public product list and slug detail responses. Keep admin-only endpoints protected. The account pages currently contain no private data and need authentication before integration.
