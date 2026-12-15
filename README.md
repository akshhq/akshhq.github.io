<div align="center">

# 👋 Hey, I'm Aksh Kumar

[![Portfolio](https://img.shields.io/badge/Portfolio-aksh.is--a.dev-FFB400?style=for-the-badge&logo=google-chrome&logoColor=black)](https://aksh.is-a.dev)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-kumaraksh-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/kumaraksh)
[![GitHub](https://img.shields.io/badge/GitHub-akshhq-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/akshhq)
[![Email](https://img.shields.io/badge/Email-akshkworks@gmail.com-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:akshkworks@gmail.com)

**B.Sc. Computer Science · Keshav Mahavidyalaya, University of Delhi**

*Frontend & Web Developer · Freelancer under AkshHQ · Data Analytics Enthusiast*

---

> *"Building production-grade web experiences — from B2B catalogues and ecommerce platforms to desktop analytics tools."*

</div>

---

## 🚀 About This Repo

This is the source code for my personal portfolio website, live at **[aksh.is-a.dev](https://aksh.is-a.dev)**.

The homepage presents my developer portfolio with an interactive portrait built using React, TypeScript, Tailwind CSS, Framer Motion and WebGL. The [original homepage](developer.html) and [AkshHQ Studio](akshhq.html) remain available as standalone pages.

### Repository layout

- `src/` — React portfolio components, profile data, styles and portrait modules
- `assets/` — production bundles generated from `src/`
- `artwork/` and `media files/` — portfolio and project image assets
- `data/` — source notes and project copy
- `scripts/` — shared and page-specific vanilla JavaScript
- `styles/` — page-specific vanilla CSS
- `index.html` — React portfolio entry page
- `akshhq.html` — AkshHQ standalone studio page
- `developer.html` — standalone developer portfolio fallback

### Working on the homepage

Use Node 22.12+ and run `npm ci`, then `npm run dev`. Edit the components in `src/`. Run `npm run build` to type-check and regenerate `assets/portfolio.js` and `assets/portfolio.css`. Commit both generated files alongside the source so GitHub Pages can serve the root directly. Use `npm run preview` to check the production version locally.

Edit the biography, skills, experience, education, projects and contact details in [src/profile.ts](src/profile.ts). The scrolling gallery and project cards use screenshots in [artwork/work](artwork/work/). The ResQNet card illustrates the project's GPS alert thresholds. The [portrait artwork notes](data/portrait.md) document the interactive portrait frames.

### Working on AkshHQ Studio

Edit the services and case studies in [akshhq.html](akshhq.html). Keep the project IDs stable because the homepage links directly to them. The studio shares the portfolio stylesheet and screenshots. [styles/studio.css](styles/studio.css) styles the showcase and brief form, and [scripts/studio.js](scripts/studio.js) adds swiping, keyboard navigation and screenshot previews. Shared interactions live in [scripts/shared.js](scripts/shared.js). Run `npm run build` after changing Tailwind classes in the HTML.

---

## 🛠 Tech Stack

<div align="center">

| Category | Technologies |
|----------|-------------|
| **Languages** | HTML5 · CSS3 · JavaScript · Python · C++ · SQL |
| **Frontend** | Responsive UI · Mobile-First · Glassmorphism · CSS Animations |
| **Backend / APIs** | REST APIs · Node.js · Express · PHP 8 · FastAPI |
| **Databases** | PostgreSQL · MySQL · SQLite · JSON Flat-File |
| **Data & Analytics** | NumPy · Pandas · Matplotlib · Jupyter |
| **DevOps & Tools** | Git · GitHub · Docker · Prisma ORM · Linux CLI |
| **Design & SEO** | Logo Design · Schema.org JSON-LD · PWA · OpenGraph |

</div>

---

## 💼 Selected Projects (AkshHQ)

> Projects under **AkshHQ** — my independent freelance practice · See complete project showcase at **[aksh.is-a.dev/akshhq](https://aksh.is-a.dev/akshhq.html)**

### 🌿 Himroots Wellness — High-Himalayan Sea Buckthorn Platform *(Under Development)*
[![Preview](https://img.shields.io/badge/Live_Preview-him--roots.vercel.app-000000?style=flat-square&logo=vercel&logoColor=white)](https://him-roots.vercel.app/)
[![Instagram](https://img.shields.io/badge/Instagram-@himroots.wellness-E4405F?style=flat-square&logo=instagram&logoColor=white)](https://www.instagram.com/himroots.wellness/)
![Status](https://img.shields.io/badge/Status-Under_Development-orange?style=flat-square)
![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_8-646CFF?style=flat-square&logo=vite&logoColor=FFD62E)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=flat-square&logo=supabase&logoColor=white)
![Razorpay](https://img.shields.io/badge/Razorpay-02042B?style=flat-square&logo=razorpay&logoColor=3395FF)

Luxury, high-performance D2C e-commerce platform and botanical archive built for **Himroots Wellness**, celebrating wild-foraged Himalayan Sea Buckthorn (*Hippophae rhamnoides*) formulations.

- 🌿 **Botanical Monograph Archive:** Dedicated 7-chapter illustrated research monograph (`/about-sea-buckthorn`) detailing high-altitude adaptations (12,000+ ft), ancient pegasus & historical lore, and Omega-7 bioactives.
- ⚡ **Client-Side SPA Architecture:** React 19, TypeScript, Vite 8, React Router v7, and Tailwind CSS v4 design tokens.
- 🎯 **Coordinated Brand Presence:** Single dynamic logo presentation using `IntersectionObserver` and Zustand to transition between hero emblem and sticky navbar without duplicate displays.
- 🛒 **Persistent Commerce Flow:** Zustand cart with browser localStorage persistence, slide-over preview, checkout validation, and Indian postal pincode verification.
- 🔒 **Secure Node.js + Express Backend:** Server-side price recalculation, Supabase PostgreSQL order persistence, PL/pgSQL order number generator (`HM-YYYYMMDD-XXXX`), and HMAC-SHA256 Razorpay payment verification.

---

### 🏥 Boat Link Medical Equipment — B2B Digital Catalogue
[![Live](https://img.shields.io/badge/Live-boatlinkmed.com-FFB400?style=flat-square&logo=google-chrome&logoColor=black)](https://boatlinkmed.com/)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

B2B digital product catalogue built from scratch in 5 days for a **UAE medical equipment trading firm** (120+ products across 15 divisions).
- Instant client-side division filters and text search without page reloads.
- Interactive modal specifications with direct WhatsApp RFQ (Request For Quote) buttons.
- Delivered end-to-end: brand identity, logo design, on-page SEO, domain DNS, and cloud deployment.

---

### 🏠 Maurice Appliances — Official Website
[![Live](https://img.shields.io/badge/Live-aksh.is--a.dev%2FMaurice--Appliances-FFB400?style=flat-square&logo=apache&logoColor=black)](https://aksh.is-a.dev/Maurice-Appliances/)
![PHP](https://img.shields.io/badge/PHP_8-777BB4?style=flat-square&logo=php&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=flat-square&logo=greensock&logoColor=black)
![Vanilla JS](https://img.shields.io/badge/Vanilla_JS-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

Full marketing + B2C product catalogue site for a **BIS/ISO-certified Indian home-appliance brand** (108 products, 11 categories).

- ⚙️ Server-side rendered PHP 8 — no SQL database; products served from a versioned JSON flat-file
- ✨ GSAP animations, Lenis smooth-scroll, SplitType, Lottie, and Schema.org JSON-LD SEO on every page
- 📦 PWA-enabled with Web App Manifest + Service Worker
- 🔗 Dealer portal, WhatsApp Business API, contact/career/newsletter forms, and multi-gateway payment scaffolding (Razorpay, Stripe, PayPal)

---

### 🍄 Guchhi — Wild-Foraged Himalayan Ecommerce
[![Live](https://img.shields.io/badge/Live-guchhi.in-FFB400?style=flat-square&logo=shopify&logoColor=black)](https://guchhi.in/)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=node.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=flat-square&logo=redis&logoColor=white)
![Razorpay](https://img.shields.io/badge/Razorpay-02042B?style=flat-square&logo=razorpay&logoColor=3395FF)

End-to-end ecommerce platform for **wild-harvested Himalayan produce** (Guchhi Mushrooms, Himalayan Red Rice, Premium Rajma).

**Frontend:**
- Scroll-driven animated hero with Mountain Elegance design system (Playfair Display, earthy palette, glassmorphism)
- Product detail pages with provenance maps, nutritional data, and cooking guides

**Backend (Node.js/Express/TypeScript):**
- PostgreSQL 16 via Prisma ORM · Redis for checkout session caching + rate limiting
- JWT access tokens + rotating opaque refresh tokens (httpOnly cookies)
- Razorpay Orders API + HMAC-SHA256 server-side signature verification
- Guest cart with UUID persistence, automatic cart merge on login
- Cloudinary image uploads · Nodemailer SMTP · Swagger / OpenAPI 3 docs at `/api-docs`
- Dockerized with GitHub Actions CI

---

### ☀️ Maurice Solar — Clean-Tech Energy Solutions
[![Live](https://img.shields.io/badge/Live-aksh.is--a.dev%2FMaurice--solar-FFB400?style=flat-square&logo=google-chrome&logoColor=black)](https://aksh.is-a.dev/Maurice-solar/)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

Multi-page corporate & clean-tech engineering web portal for a Himachal Pradesh-based solar energy company (2,000+ rooftop solar water heater installations, 355+ on-grid solar systems, national vendor under PM Surya Ghar Muft Bijli Yojana).

- ⚡ **Interactive Solar Savings Calculator:** Custom calculation engine estimating recommended solar capacity (kW), annual & 25-year financial savings, required roof area, and CO₂ offset with direct WhatsApp quote dispatch
- 🔄 **Interactive System Visualizer:** Dynamic node-flow visualization demonstrating on-grid vs. off-grid solar energy distribution and net metering
- 📐 **Full EPC & Product Suite:** Dedicated sections for turnkey EPC workflows, technical specifications for panels/inverters/water heaters/streetlights, and project case studies (Bhuttico 22 kWh, Himcapes Law College 55 kWh, 5 MW Solar Park)
- 📱 **Clean-Tech UX:** Tabbed product filtering, responsive image lightbox, animated viewport metrics, and accessibility-first reduced-motion support

---

## 🛠️ Personal & Open-Source Projects

### 🛡️ ResQNet — Emergency Response System
[![Source](https://img.shields.io/badge/GitHub-resqnet-181717?style=flat-square&logo=github)](https://github.com/akshhq/resqnet)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)
![WebSockets](https://img.shields.io/badge/WebSockets-010101?style=flat-square&logo=socketdotio)
![Leaflet.js](https://img.shields.io/badge/Leaflet.js-199900?style=flat-square&logo=leaflet&logoColor=white)

Real-time emergency response coordination system with high-frequency GPS tracking.
- FastAPI + WebSocket backend · Leaflet.js interactive map dashboard
- 3-tier risk escalation engine with automated 30s/90s alert levels

---

### 🖥️ ActivityProfiler-Desktop — Windows Activity Tracker
[![Source](https://img.shields.io/badge/GitHub-ActivityProfiler--Desktop-181717?style=flat-square&logo=github)](https://github.com/akshhq/ActivityProfiler-Desktop)
![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=flat-square&logo=sqlite&logoColor=white)

Privacy-first Windows desktop app tracking application & browser usage locally — zero cloud dependencies.
- Tkinter GUI · SQLite database · Matplotlib analytics charts · CSV export · one-click installer

---

### 🎉 College Fest Website — Blitz × KMV
[![Source](https://img.shields.io/badge/GitHub-tryst-181717?style=flat-square&logo=github)](https://github.com/akshhq/tryst)
[![Demo](https://img.shields.io/badge/Live_Demo-akshhq.github.io%2Ftryst-FFB400?style=flat-square)](https://akshhq.github.io/tryst/)

Official annual fest hub for Keshav Mahavidyalaya — designed and shipped solo in under 3 weeks.
- Live registration portals, scheduling updates, and official event branding

---

## 📊 GitHub Stats

<div align="center">

[![GitHub Stats](https://github-readme-stats.vercel.app/api?username=akshhq&show_icons=true&theme=dark&bg_color=111111&title_color=FFB400&icon_color=FFB400&text_color=ffffff&border_color=333333)](https://github.com/akshhq)

[![Top Languages](https://github-readme-stats.vercel.app/api/top-langs/?username=akshhq&layout=compact&theme=dark&bg_color=111111&title_color=FFB400&text_color=ffffff&border_color=333333)](https://github.com/akshhq)

</div>

---

## 🏢 Experience

| Period | Role | Organisation |
|--------|------|-------------|
| Jan 2025 — Present | **President** | Blitz · Keshav Mahavidyalaya |
| June 2026 — Dec 2026 | **Campus Mantri** (Official Campus Representative) | GeeksforGeeks × KMV, University of Delhi |
| June 2026 — July 2026 | **Full Stack Development Intern** | Decode Labs (Govt-registered) |
| May 2026 — Present | **Freelance Web Developer** | AkshHQ (Independent) |
| 2025 — 2026 | Social Media Sub-Head & Ground Volunteer | Voice of Youth, Delhi — NGO |
| 2024 — 2026 | Joint Secretary & Field Volunteer | Project Sukh — NPO (Feed the Unfed) |
| 2024 — 2026 | Treasurer | National Service Scheme (NSS) · KMV |

---

## 🎓 Education

**B.Sc. Computer Science** — Keshav Mahavidyalaya, University of Delhi *(2024 – 2028)*  
CGPA: 7.12 / 10 (till 3rd semester)

**Class XII – PCM, CBSE** — Sachdeva Public School, Rohini *(2024)*

---

## 📬 Get in Touch

<div align="center">

| | |
|---|---|
| 📍 **Location** | Delhi – 110085, India |
| 🌐 **Portfolio** | [aksh.is-a.dev](https://aksh.is-a.dev) |
| 💼 **LinkedIn** | [linkedin.com/in/kumaraksh](https://www.linkedin.com/in/kumaraksh) |
| 📧 **Email** | [akshkworks@gmail.com](mailto:akshkworks@gmail.com) |
| 📞 **Phone** | +91 98112 52080 |

**Open to:** frontend roles · web development · data analytics · internships · freelance collaborations

</div>

---

<div align="center">

*© 2026 Aksh Kumar · Built with ❤️ under [AkshHQ](https://aksh.is-a.dev)*

</div>
