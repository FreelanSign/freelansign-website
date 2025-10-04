# FreelanSign — Site vitrine (Next.js + Tailwind v4)

> **Des devis et signatures en minutes, pas en heures.**

Site marketing + blog + contact pour FreelanSign, construit en **Next.js (App Router)**, **TypeScript** et **Tailwind v4**, avec une architecture **Clean Architecture**.

---

## ✨ Fonctionnalités

- **Landing page** sans screenshots (sections Hero, Features, Pricing, CTA)
- **Blog Markdown** (Frontmatter YAML, rendu GFM)
- **Formulaire de contact** via **EmailJS** (appel REST **côté serveur**)
- **Mini CMS** local (`/admin`) : éditeur Markdown + preview (sans persistance pour l’instant)
- **Clean Architecture** (domain/use-cases/infrastructure/presentation)
- **Tailwind v4** + variables CSS de marque
- **SEO de base** via `metadata` Next
- **Animations légères** (révélation au scroll)

---

## 🧱 Stack

- **Next.js 15+** (App Router, `src/`)
- **TypeScript**
- **Tailwind CSS v4** (`@tailwindcss/postcss`)
- **gray-matter**, **react-markdown**, **remark-gfm**
- **Zod** (validation)
- **EmailJS** (REST API, server-side)

Node recommandé : **v20+** (LTS) ou **v22**.

---
## Développeurs

[Bertrand Renaudin](https://github.com/bertrand2808)
## License

MIT © FreelanSign

---
