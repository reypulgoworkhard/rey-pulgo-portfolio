import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { blogContent } from '@/data/blog';
import { Card, CardContent } from '@/components/ui/Card';

export function generateStaticParams() {
  return blogContent.posts.map((p) => ({ slug: p.slug }));
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogContent.posts.find((p) => p.slug === params.slug);
  if (!post) notFound();
  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen pt-16">
        <article className="py-16 lg:py-24">
          <div className="section-container max-w-3xl">
            <Link href="/blog" className="inline-flex items-center gap-2 text-accent font-body text-body-sm mb-6 hover:underline">← Back to insights</Link>
            <div className="flex items-center gap-3 mb-4 text-body-sm text-text-muted">
              <span>{post.published}</span>
              <span>•</span>
              <span>{post.readMinutes} min read</span>
              <span>•</span>
              <span className="text-accent">{post.category}</span>
            </div>
            <h1 className="font-heading text-display-xl font-bold text-text-primary mb-8">{post.title}</h1>
            <Card variant="default" padding="lg">
              <CardContent className="space-y-8">
                {post.body.map((section, i) => (
                  <div key={i}>
                    {section.heading && <h2 className="font-heading text-display-sm font-bold text-text-primary mb-3">{section.heading}</h2>}
                    {section.paragraphs.map((p, j) => (
                      <p key={j} className="font-body text-body-base text-text-secondary leading-relaxed mb-3">{p}</p>
                    ))}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}