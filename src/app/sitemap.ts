import type { MetadataRoute } from 'next';
import { caseStudiesContent } from '@/data/portfolio';
import { blogContent } from '@/data/blog';
import { SITE_URL } from '@/lib/site-config';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const routes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE_URL}/pricing/`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/case-studies/`, lastModified, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/blog/`, lastModified, changeFrequency: 'weekly', priority: 0.6 },
    { url: `${SITE_URL}/sla/`, lastModified, changeFrequency: 'yearly', priority: 0.4 },
    ...caseStudiesContent.caseStudies.map((cs) => ({
      url: `${SITE_URL}/case-studies/${cs.slug}/`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...blogContent.posts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}/`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];

  return routes;
}
