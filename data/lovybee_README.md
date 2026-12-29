# LovyBee — Custom E-commerce Storefront

- **Project type:** Client e-commerce website / D2C storefront
- **Developer:** AkshHQ
- **Development website:** [lovybee.vercel.app](https://lovybee.vercel.app/)
- **Source:** [GitHub repository](https://github.com/akshhq/Lovybee)
- **Status:** Frontend and public catalogue deployed for development review; commerce integration in progress.
- **Reference updated:** 23 December 2026

## Portfolio summary

Designed and developed a responsive, custom shopping experience for LovyBee, bringing skincare and beauty together with lifestyle accessories and 3D-printed creations. The frontend pairs distinct visual identities with reusable shopping components and a static-first architecture designed for an independently managed commerce backend.

## Project context

LovyBee needed a distinctive storefront for two main collections:

- **Skin care & Beauty** — a soft blush/lilac visual theme.
- **Lifestyle** — a warm bronze/amber theme for lighting, figurines, accessories and other lifestyle products.

The goal is to preserve a polished branded experience while allowing the business owner to manage its catalogue, prices, inventory, orders and fulfilment through established commerce dashboards.

## Implemented experience

- Product-focused hero carousel and two themed collection experiences.
- Interactive collection galleries, full collection views, search and category filtering.
- Product-detail pages with optimized photography, image galleries, variants and selection states.
- Responsive product cards, cart and wishlist interfaces; separate local sample account and checkout flows for developer testing.
- Custom product enquiry and image-only 360-degree product preview approach, where approved assets exist.
- Responsive design, keyboard/accessibility improvements, page metadata, optimized WebP imagery and coherent visual hierarchy.
- Typed WooCommerce checkout/price/stock adapter with fixture tests; actual merchant integration remains pending.
- Separate private local and public release builds, static artifact verification, GitHub Actions quality checks and automatic Git-to-Vercel review deployments.

## Technology stack

| Layer | Technology / approach |
| --- | --- |
| Frontend | Next.js App Router, React, TypeScript |
| UI and animations | Tailwind CSS, Motion |
| Build | Static export (HTML/CSS/JS) |
| Catalogue | Typed product, variant and category models |
| Validation | ESLint, TypeScript, unit tests and static artifact checks |
| Hosting (review) | Vercel |
| Source and CI | GitHub, GitHub Actions |
| Commerce (planned) | External WooCommerce backend, WordPress/MySQL |
| Payment / shipping (planned) | Razorpay and ShipKia |

## Architecture and engineering highlight

A static frontend decouples brand design and hosting from commerce operations. Planned WooCommerce Store API integration will fetch live prices, inventory, product data and variants, revalidate them on navigation and before checkout, and use hosted checkout and customer accounts. WooCommerce manages the authoritative data; payment and delivery integrations remain server-side through verified provider connectors. Current release deliberately disables local sample transactions and private configuration.

This design avoids maintaining a redundant product database or custom owner dashboard while allowing commercial deployment to a suitable separate host. New product routing and SEO, synchronization performance, actual payments, fulfilment and domain email delivery remain acceptance work to complete.

## Suggested portfolio copy

**Short card description:** A custom responsive D2C storefront for skincare, beauty and lifestyle products, featuring themed collections, interactive product galleries, shopping interfaces and a static-first architecture prepared for external commerce integration.

**Case study:** Developed LovyBee's independently branded Next.js storefront, with separate Skin care & Beauty and Lifestyle experiences, product discovery and reusable shopping UI. Added typed catalogue/variant handling, secure release separation, automated static export verification and GitHub-connected Vercel deployments. The merchant-managed WooCommerce, payment and delivery integration is the next implementation stage.

**Tags:** Next.js · React · TypeScript · Tailwind CSS · E-commerce · Responsive UI · Static Export · GitHub Actions · Vercel

## Portfolio images / update checklist

- Existing homepage and Mountain Peak Ambient Lamp images are from an earlier local build; refresh to current Vercel design when updating the portfolio.
- Recommended screenshots: desktop homepage with the two revised collections, product-detail gallery, mobile collection or product page, and cart/wishlist UI. Do not show private admin, test customer data or internal documents.
- Use the verified Vercel review link above instead of the retired GitHub Pages showcase for new portfolio updates.
- When commerce is complete, update the status and case study with verified features only. Replace planned integration labels after live backend, payments, shipping, customer account and forms are tested and accepted. Update deployment URL if the final commercial domain is approved and active.
- No unverified revenue, order metrics, customer reviews or security guarantees.
