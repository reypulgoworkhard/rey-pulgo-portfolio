import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { blogContent } from '@/data/blog';
import { Card, CardContent } from '@/components/ui/Card';

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen pt-16">
        <section className="py-16 lg:py-24">
          <div className="section-container max-w-4xl">
            <h1 className="font-heading text-display-xl font-bold text-text-primary mb-2">Insights</h1>
            <p className="font-body text-body-lg text-text-secondary mb-10">{blogContent.intro}</p>
            <div className="space-y-6">
              {blogContent.posts.map((post) => (
                <Card key={post.slug} variant="default" padding="lg">
                  <CardContent>
                    <div className="flex items-center gap-3 mb-2 text-body-sm text-text-muted">
                      <span>{post.published}</span>
                      <span>•</span>
                      <span>{post.readMinutes} min read</span>
                      <span>•</span>
                      <span className="text-accent">{post.category}</span>
                    </div>
                    <h2 className="font-heading text-display-sm font-bold text-text-primary mb-2">
                      <Link href={`/blog/${post.slug}`} className="hover:text-accent transition-colors">{post.title}</Link>
                    </h2>
                    <p className="font-body text-body-base text-text-secondary">{post.metaDescription}</p>
                    <Link href={`/blog/${post.slug}`} className="inline-block mt-4 text-accent font-body text-body-sm hover:underline">Read more →</Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}