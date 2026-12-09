# Rey Pulgo Portfolio

Last updated: 2026-12-08

Premium personal portfolio website for RENANTE "REY" PULGO JR.

**Core message:** "I don't just complete tasks. I help businesses organize, operate, and grow through reliable support, efficient processes, intelligent technology, and practical digital solutions."

**Target audience:** business owners, entrepreneurs, startups, agencies

## Tech Stack

- **Framework:** Next.js 14 (App Router), TypeScript (strict mode)
- **UI Library:** React 18
- **Animations:** Framer Motion v11
- **Styling:** Tailwind CSS v3
- **Icons:** Lucide React + inline SVG paths
- **Fonts:** Space Grotesk (headings) + Inter (body) via `next/font/google`

## Project Structure

```
src/
├── app/
│   ├── layout.tsx        # Root layout, SEO metadata, JSON-LD Person schema, fonts
│   ├── page.tsx          # Main page composing all 11 sections
│   ├── globals.css       # Global styles
│   ├── pricing/page.tsx  # /pricing — tier cards, scope-change tracker, change-request form
│   ├── sla/page.tsx      # /sla — service level agreement
│   ├── privacy/page.tsx  # /privacy — privacy policy
│   ├── blog/
│   │   ├── page.tsx          # /blog — article list
│   │   └── [slug]/           # /blog/[slug] — SSG article pages
│   └── case-studies/
│       └── [slug]/           # /case-studies/[slug] — SSG case study pages + JSON-LD
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx    # Navigation with mobile menu
│   │   ├── Footer.tsx    # Footer with contact & social links
│   │   └── ServiceWorkerRegister.tsx  # PWA service worker registration
│   ├── sections/         # 11 page sections
│   │   ├── About.tsx
│   │   ├── AIWorkflows.tsx
│   │   ├── Contact.tsx
│   │   ├── Education.tsx
│   │   ├── Experience.tsx
│   │   ├── Hero.tsx
│   │   ├── Process.tsx
│   │   ├── Projects.tsx
│   │   ├── Services.tsx
│   │   ├── Skills.tsx
│   │   └── WhyWorkWithMe.tsx
│   └── ui/
│       ├── Button.tsx    # Reusable button (isLoading prop)
│       └── Card.tsx      # Reusable card component
├── lib/
│   └── utils.ts          # cn() helper (clsx + tailwind-merge), formatDate
└── data/
    ├── portfolio.ts      # Centralized content data (all sections)
    └── blog.ts           # blogContent: seed posts for /blog (slug, dates, body)
```

## Key Files

| File | Purpose |
|------|---------|
| `src/app/layout.tsx` | Root layout, SEO metadata, Open Graph, Twitter cards, JSON-LD Person schema, fonts, `metadataBase: new URL('https://reypulgoworkhard.github.io/')` |
| `src/app/page.tsx` | Composes all 11 sections in order, plus BreadcrumbList + FAQPage JSON-LD |
| `src/data/portfolio.ts` | All content: skills, certifications, education, languages, projects, services, work process, testimonials, contact info, pricing, SLA, privacy |
| `src/data/blog.ts` | Blog content: `blogContent.posts` (slug, title, excerpt, category, readTime, publishedAt, author, tags, body) |
| `src/app/pricing/page.tsx` | `/pricing` — pricing tiers, scope-change tracker, change-request form; BreadcrumbList + Service + FAQPage JSON-LD |
| `src/app/case-studies/[slug]/page.tsx` | `/case-studies/[slug]` — server component, `generateStaticParams`, CreativeWork + BreadcrumbList JSON-LD per project |
| `src/app/blog/[slug]/page.tsx` | `/blog/[slug]` — `generateStaticParams`, renders client `BlogContent` |
| `src/components/ui/Button.tsx` | Button with `isLoading` prop |
| `tailwind.config.js` | Design system: colors (#131211 primary, #1E1D1B secondary, #242321 card, #F55D0A accent), fonts, custom easing |

## Available Scripts

```bash
npm run dev    # Start dev server at http://localhost:3000
npm run build  # Production build (static generation)
npm run start  # Start production server
npm run lint   # Run ESLint
```

## Design System

**Colors:**
- Primary: `#131211` (dark near-black background)
- Secondary: `#1E1D1B`
- Card: `#242321`
- Accent: `#F55D0A` (orange)
- Text primary: `#FFFFFF`, secondary: `#B5B5B5`, muted: `#8A8A8A`
- Border: `#383634`

**Fonts:**
- Headings: Space Grotesk
- Body: Inter

**Animation note:** Use Framer Motion's built-in easings (`easeIn`, `easeOut`, `easeInOut`, `linear`, `circIn`, `circOut`, `backIn`, `backOut`, `anticipate`). Do NOT use `easeOutExpo` — that's a GSAP/jQuery easing and causes a runtime error in Framer Motion ("Invalid easing type"). Use `easeOut` instead.

## Key Conventions

- **Data-first:** All content lives in `src/data/portfolio.ts`. Components render from this data.
- **Component props:** `Card` accepts `variant` ("default" \| "outlined"), `padding` ("sm" \| "md" \| "lg"), `hover` (boolean). `Button` accepts `isLoading` (boolean).
- **Icons:** Skill categories use `icon` (SVG path string) + `iconBg` (Tailwind color class). Certifications have `credentialId` + `url`.
- **SEO:** Metadata in `layout.tsx` with `metadataBase` set to `https://reypulgoworkhard.github.io/`. Open Graph image at `/og-image.png`.
- **JSON-LD:** Person structured data in `layout.tsx`. Page-level schemas follow the house pattern: `siteUrl = 'https://reypulgoworkhard.github.io/rey-pulgo-portfolio'`, trailing-slash URLs, inline `<script type="application/ld+json" dangerouslySetInnerHTML>` in the page. `/pricing` (in a client component): BreadcrumbList + Service + FAQPage. `/case-studies/[slug]` (server component): CreativeWork + BreadcrumbList per project; unknown slugs get no schema. Home: BreadcrumbList + FAQPage. Do NOT invent `datePublished` for case studies (projectsContent has no dates); blog posts have `publishedAt`.
- **Routing/SSG:** Static export (`output: 'export'`, `trailingSlash: true`) deployed to GitHub Pages with `basePath: '/rey-pulgo-portfolio'` in `next.config.mjs`. Dynamic routes use `generateStaticParams` (4 case studies, 4 blog posts). Internal links must use `next/link` — raw `<a href>` does not get the basePath prepended and 404s on GitHub Pages.

## Build Status

Production build (`npm run build`) completes successfully — 16/16 static pages prerender (home, pricing, sla, privacy, blog + 4 posts, 4 case studies). Remaining lint warnings are intentional: `no-img-element` (images.unoptimized static export) and `google-font-preconnect` (layout.tsx).

## Known Issues / Next Steps

- Responsive layout testing across breakpoints pending
- Update `metadataBase` URL when a custom domain goes live
- Contact and change-request forms are simulated (static export has no backend)
