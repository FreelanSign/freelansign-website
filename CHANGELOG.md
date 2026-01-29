# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.2.1] - 2026-01-29

### Bug Fixes

- Fix remaining UI bugs and edge cases
- Fix security alert in dependencies

### Other

- UI styling improvements and refinements

---

## [1.2.0] - 2026-01-26

### Features

- **UI/UX Redesign**: Light theme redesign with improved readability
  - Modern typography enhancements across all pages
  - Updated color palette for better visual hierarchy
  - Improved component styling and spacing
  - Enhanced visual consistency throughout the application

- **RGPD-Compliant Legal Pages**:
  - Add comprehensive mentions légales (legal notices) page with company information, hosting details, and IP rights
  - Implement politique de confidentialité (privacy policy) with full GDPR compliance
  - Implement no-cookies banner component with transparent privacy messaging and session-based dismissal
  - Add LegalPageLayout component with elegant typography for legal content
  - Create reusable legal page content components with environment variable configuration
  - Update footer with proper links to legal pages
  - Add legal pages to sitemap with appropriate metadata
  - Update site configuration with .fr domain
  - Update organization structured data with founding date and contact information

### Bug Fixes

- Fix security alert in dependencies

### Other

- Remove npm lockfile and enforce pnpm package manager for consistency

All pages are fully RGPD-compliant, support environment variable configuration for company details, and include proper metadata for SEO.

---

## [1.1.1] - 2026-01-25

### Bug Fixes

- Fix security vulnerability in dependency (package-lock.json update)

---

## [1.1.0] - 2026-01-23

### Features

- **RGPD & Legal Compliance**:
  - Add comprehensive mentions légales (legal notices) page with company information, hosting details, and IP rights
  - Implement politique de confidentialité (privacy policy) with full GDPR compliance
  - Implement no-cookies banner component with transparent privacy messaging and session-based dismissal
  - Add LegalPageLayout component with elegant dark theme typography for legal content
  - Create reusable legal page content components with environment variable configuration
  - Update footer with proper links to legal pages (mentions-legales and politique-confidentialite)
  - Add both legal pages to sitemap with yearly update frequency
  - Update site configuration with .fr domain
  - Update organization structured data with founding date and contact information

All pages are fully RGPD-compliant, support environment variable configuration for company details, and include proper metadata for SEO.

---

## [1.0.0] - 2026-01-23

### Breaking Changes

- **UI Redesign**: Complete redesign of marketing website with new landing page sections, updated header/footer, and redesigned navigation
- **Contact Form Migration**: Contact form submission migrated from API route to client-side EmailJS integration (breaking change for API consumers)
- **Blog Content Removed**: Blog-related content removed from production deployment

### Features

- Add product page and beta signup form functionality
- Redesign marketing website with new landing page sections, updated header/footer, and beta signup form
- Implement toast notifications for user feedback
- Replace generic features section with product showcase component displaying visual application mockups
- Enhance marketing layout metadata with Open Graph properties and improved title tags
- Integrate Tailwind CSS variable syntax updates and refined color palette
- Update product links to anchor navigation
- SEO Implementation:
  - Add `robots.txt` for search engine guidance
  - Implement dynamic sitemap generation (`sitemap.ts`)
  - Add canonical URLs support
  - Add structured data (Organization, WebSite, BlogPosting schemas)
- Vercel deployment configuration:
  - Create `vercel.json` with production settings
  - Setup Next.js configuration for production builds
  - Build optimization and asset caching headers
- Production-Ready Deployment (closes #3):
  - Security headers implementation (CSP, HSTS, X-Frame-Options, X-Content-Type-Options)
  - Error boundary pages (error.tsx, global-error.tsx, not-found.tsx)
  - Performance optimization with improved logo size
  - Ready for `freelansign.fr` domain deployment

### Bug Fixes

- Fix laggy animations in components
- Remove blog-related content from production build
- Optimize logo size from 1.3MB to production-ready dimensions
- Improve sitemap generation and accessibility

### Technical Updates

- Update Next.js configuration for production deployment
- Setup Vercel configuration for production environment
- Optimize build process for production
- Migrate font loading to `next/font`
- Implement proper error handling with error boundaries

### Notes

This release represents a major milestone, transforming the website from beta to production-ready. The complete UI redesign aligns with the Vercel Deployment Plan (issue #3), introducing a modern, user-focused interface with improved performance and SEO capabilities.

---

## [0.1.0] - 2025-11-20

Initial release of FreelanSign marketing website.
