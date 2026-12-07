import BlogContent from './BlogContent';

export function generateStaticParams() {
  return [
    { slug: 'ai-content-pipeline' },
    { slug: 'ghl-migration' },
    { slug: 'operations-framework' },
    { slug: 'clinical-admin-support' },
  ];
}

export default function BlogPostPage() {
  return <BlogContent />;
}
