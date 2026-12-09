# Analytics (Plausible)

Privacy-friendly, cookieless page analytics — no consent banner needed (GDPR-clean for a personal portfolio). The script is ~1KB, deferred, and only renders when configured, so the current build ships zero tracking code.

## Current state

**Off.** No Plausible account/domain exists yet, and GitHub Pages can't host analytics itself. The script tag in `src/app/layout.tsx` renders only when `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` is set at build time.

## How to activate (Plausible Cloud — recommended, zero ops)

1. Sign up at [plausible.io](https://plausible.io) and add site `reypulgoworkhard.github.io`
2. Repo → Settings → Secrets and variables → Actions → **Variables** tab → add:
   - `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` = `reypulgoworkhard.github.io`
3. Push to `main` (or re-run the Deploy workflow). Done — the script goes live.

Optional: self-hosted Plausible/Umami — additionally set `NEXT_PUBLIC_PLAUSIBLE_SCRIPT_URL` to your instance's script URL (e.g. `https://analytics.yourdomain.com/js/script.js`). Umami users: use the Plausible-compatible snippet from your Umami docs or swap the tag in `layout.tsx` for Umami's `data-website-id` form.

## What you get

Page views, referral sources (SEO signal), top pages, scroll engagement. Feeds the SEO work in task #10.
