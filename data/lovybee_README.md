# LovyBee — 3D Creations & Beauty / Lifestyle Storefront

A custom responsive product catalogue and evolving D2C storefront for **LovyBee**, developed by AkshHQ. It brings together sculptural 3D-printed lamps, desk accessories and everyday beauty and lifestyle products under one brand.

- [Website preview](https://aksh.is-a.dev/Lovybee/)
- [Source code](https://github.com/akshhq/Lovybee)
- Status: catalogue preview; commercial integrations are in development.

## Design and catalogue experience

- A product-led hero carousel and separate collection experiences with a warm amber/bronze direction for 3D Creations and blush/lilac for Beauty & Lifestyle.
- Collection galleries and dedicated full catalogue pages, category filters and searchable product discovery.
- Individual product pages with photos, thumbnails, zoom, variants where available, and product descriptions.
- Browser-local wishlist; marketplace links or brand enquiry where supported.
- Custom 3D-print enquiry, accessible navigation, responsive layouts and SEO metadata.
- Optional rendered 360-degree product previews for approved products with suitable supplied assets; printable source geometry remains private.

## Architecture and technology

| Layer | Technology |
| --- | --- |
| Frontend | Next.js App Router, React, TypeScript |
| Styling and interaction | Tailwind CSS, CSS modules, Motion |
| Catalogue | Typed product and category records |
| Build | Next.js static export |
| Preview hosting | GitHub Pages via GitHub Actions |

The static catalogue builds to `out/`. Approved product photographs are optimized for web use; product data lives in the typed catalogue. No private merchant credentials or original 3D model files belong in the public build.

## Commercial roadmap

The next phase connects the custom storefront to Shopify for live product and variant data, cart and hosted guest checkout. Razorpay checkout and a supported shipping integration are subject to merchant onboarding, compatibility checks and end-to-end testing. An approved new product handle must be included in a fresh static build before its direct route is linked publicly. Current preview is not a claim that live payments, inventory sync or shipment fulfilment are enabled.

## Development

Requires Node.js 22+ and npm. See the [project repository](https://github.com/akshhq/Lovybee) for the current setup and scripts.

```bash
npm ci
npm run dev
npm run build
```

## Portfolio screenshots

The portfolio includes homepage and Mountain Peak Ambient Lamp screenshots from the local preview. The screenshots illustrate the storefront design, not production checkout readiness.
