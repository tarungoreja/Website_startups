# GridSafe Technologies — Marketing Site PRD

## Original Problem Statement
Build a multi-page corporate landing site for **GridSafe Technologies Private Limited**, modelled on the layout of https://landing-hub-396.emergent.host/, using the supplied pitch deck (`GridSafe_PitchDeck_v2.pptx`) and logo. Must include bios of three Co-Founders: Mohanish Gulati, Aruna Punjabi, and Geetika Dumbhare (bio TBD).

## User Choices
- **Geetika's bio:** Placeholder card "Bio coming soon" with name + title
- **Contact form:** Static (mailto only, no DB persistence)
- **Scope:** Multi-page (Home, Services, About, Contact)
- **Theme:** Light theme with brand green/blue accents
- **Contact info displayed:** info@gridsafetechnologies.in · +91-91311 98768 · www.gridsafetechnologies.in

## Architecture
- **Stack:** React 19 (CRA + Craco) + Tailwind + Shadcn primitives + Sonner toasts. No backend integration on this site.
- **Routing:** `react-router-dom` v7 with routes `/`, `/services`, `/about`, `/contact`, catch-all → `/`.
- **Content store:** `/app/frontend/src/lib/siteData.js` — single source of truth (brand, services, industries, roadmap, team, AuditXpert features, imagery).
- **Layout:** Sticky glass navbar (transparent → backdrop-blurred on scroll) + page outlet + dark footer.
- **Typography:** Outfit (display) + IBM Plex Sans (body).
- **Brand palette:** Green `#2EA84E`, Blue `#1B6FB0`, Ink `#0F172A`.

## Implemented (2025-12)
- ✅ Home: hero w/ stats + product image, dark stats band, 6-card services grid, AuditXpert AI spotlight, industries grid (6), why-GridSafe differentiators (6), gradient CTA banner.
- ✅ Services: hero, 5 alternating service-portfolio rows + 6th (AI & Innovation Platforms), 6-item innovation roadmap, dark AuditXpert deep-dive with 5 feature cards.
- ✅ About: hero, Mission/Vision split (light + dark cards), 3 Co-Founder cards (Mohanish + Aruna full bios; Geetika with "Profile updating soon" badge), partner CTA.
- ✅ Contact: hero, contact info card + brand gradient sidebar, validated mailto-only form (name, email, company, message) with toast feedback + success banner.
- ✅ Navbar (desktop + mobile menu), brand-coloured footer with full contact block, smooth scroll-to-top on route change.
- ✅ All interactive/info elements carry `data-testid` attributes.
- ✅ Frontend testing agent: 100% pass rate, no JS errors.

## Personas
- **Prospective government / PSU buyer** evaluating digital transformation partners.
- **Enterprise CIO / CISO** scoping infra + cloud + security consolidation.
- **Pharma compliance lead** researching AuditXpert AI for audit-readiness.
- **Investor / partner** reviewing leadership, services and innovation roadmap.

## P0/P1/P2 Backlog
- **P1** Add Geetika Dumbhare full bio when supplied.
- **P1** Add real team photos (currently initials avatars).
- **P1** Wire the contact form to MongoDB + email forwarding when GridSafe is ready to capture leads.
- **P2** Add Case Studies / Clients section with logos and a 2–3 sentence outcome blurb per engagement.
- **P2** Dedicated AuditXpert AI product page with screenshots, ROI calculator and "Request Demo" intake.
- **P2** Insights / Blog section (SEO + thought leadership for regulated industries).
- **P2** Add LinkedIn + email icons on each leadership card.
- **P3** Multilingual support (EN + HI) for government audiences.

## Next Tasks
1. Collect Geetika's bio → drop into `siteData.js → TEAM[2].bio`.
2. Decide if/when contact form should persist to MongoDB.
3. Source professional headshots for the three Co-Founders.
4. Plan a dedicated AuditXpert AI product page.
