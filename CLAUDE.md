# Rey Pulgo Portfolio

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
│   ├── layout.tsx        # Root layout, SEO metadata, JSON-LD structured data, fonts
│   ├── page.tsx          # Main page composing all 11 sections
│   └── globals.css       # Global styles
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx    # Navigation with mobile menu
│   │   └── Footer.tsx    # Footer with contact & social links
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
│   └── utils.ts          # cn() helper (clsx + tailwind-merge)
└── data/
    └── portfolio.ts      # Centralized content data (all sections)
```

## Key Files

| File | Purpose |
|------|---------|
| `src/app/layout.tsx` | Root layout, SEO metadata, Open Graph, Twitter cards, JSON-LD Person schema, fonts, `metadataBase: new URL('https://reypulgo.com')` |
| `src/app/page.tsx` | Composes all 11 sections in order |
| `src/data/portfolio.ts` | All content: skills, certifications, education, languages, projects, services, work process, testimonials, contact info |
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
- **SEO:** Metadata in `layout.tsx` with `metadataBase` set to `https://reypulgo.com`. Open Graph image at `/og-image.png`.
- **JSON-LD:** Person structured data embedded in `layout.tsx`.

## Build Status

Production build (`npm run build`) completes successfully — compiled with no errors or warnings, static pages generated for all routes.

## Known Issues / Next Steps

- Responsive layout testing across breakpoints pending
- Deployment to Vercel/Netlify pending
- Update `metadataBase` URL when domain goes live
