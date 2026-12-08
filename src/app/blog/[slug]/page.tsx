import BlogContent from './BlogContent';
import { personalInfo } from '@/data/portfolio';
import { blogContent } from '@/data/blog';

const siteUrl = 'https://reypulgoworkhard.github.io/rey-pulgo-portfolio';

export function generateStaticParams() {
  return [
    { slug: 'ai-content-pipeline' },
    { slug: 'ghl-migration' },
    { slug: 'operations-framework' },
    { slug: 'clinical-admin-support' },
  ];
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogContent.posts.find((p) => p.slug === params.slug);

  // Unknown slug: BlogContent renders its own not-found state; no schema to emit.
  if (!post) {
    return <BlogContent />;
  }

  const articleUrl = `${siteUrl}/blog/${params.slug}/`;

  const jsonLdArticle = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    url: articleUrl,
    datePublished: post.publishedAt,
    keywords: post.tags.join(', '),
    author: {
      '@type': 'Person',
      name: personalInfo.name,
      url: `${siteUrl}/`,
    },
  };

  const jsonLdBreadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: post.title, item: articleUrl },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />
      <BlogContent />
    </>
  );
}
