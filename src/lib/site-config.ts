/**
 * Canonical site configuration.
 *
 * The portfolio is deployed on two hosts, but Vercel is canonical:
 *   https://rey-pulgo-portfolio.vercel.app   (production, root path)
 *   https://reypulgoworkhard.github.io/rey-pulgo-portfolio/  (GitHub Pages mirror, subpath)
 *
 * All absolute URLs in metadata / JSON-LD / sitemap point to the Vercel canonical host so
 * search engines see a single source of truth. The per-host asset basePath is handled
 * separately in next.config.mjs (Vercel => '', GitHub Pages => '/rey-pulgo-portfolio').
 */

export const SITE_URL = 'https://rey-pulgo-portfolio.vercel.app';
export const SITE_DOMAIN = 'rey-pulgo-portfolio.vercel.app';
export const SITE_NAME = 'REY PULGO | Business Operations & AI-Enabled Digital Solutions';
