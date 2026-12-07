'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useParams } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ServiceWorkerRegister } from '@/components/layout/ServiceWorkerRegister';
import { Button } from '@/components/ui/Button';
import { blogContent } from '@/data/blog';
import { formatDate } from '@/lib/utils';

export default function BlogContent() {
  const params = useParams<{ slug: string }>();
  const post = blogContent.posts.find((p) => p.slug === params?.slug);

  if (!post) {
    return (
      <>
        <Navbar />
        <ServiceWorkerRegister />
        <main id="main-content" className="pt-16 sm:pt-20">
          <div className="section-container py-24 text-center">
            <h1 className="font-heading text-display-lg font-bold text-text-primary mb-4">
              Article not found
            </h1>
            <p className="font-body text-body-lg text-text-secondary mb-8">
              The article you&apos;re looking for doesn&apos;t exist or has been moved.
            </p>
            <Link href="/blog/">
              <Button variant="primary">Back to Blog</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <ServiceWorkerRegister />
      <main id="main-content" className="pt-16 sm:pt-20">
        <article>
          {/* Article Header */}
          <section className="relative py-16 lg:py-20 overflow-hidden">
            <div className="absolute inset-0" aria-hidden="true">
              <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
            </div>
            <motion.div
              className="relative section-container max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <Link
                href="/blog/"
                className="font-body text-caption text-text-muted hover:text-accent transition-colors"
              >
                ← All articles
              </Link>
              <div className="flex items-center gap-3 mt-6 mb-4">
                <span className="px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent font-body text-caption font-medium">
                  {post.category}
                </span>
                <span className="font-body text-caption text-text-muted">{post.readTime}</span>
              </div>
              <h1 className="font-heading text-display-xl font-bold text-text-primary mb-6">
                {post.title}
              </h1>
              <p className="font-body text-body-lg text-text-secondary leading-relaxed mb-4">
                {post.excerpt}
              </p>
              <p className="font-body text-caption text-text-muted">
                By {post.author} · {formatDate(post.publishedAt)}
              </p>
            </motion.div>
          </section>

          {/* Article Body */}
          <section className="relative pb-20 lg:pb-32">
            <div className="section-container max-w-3xl mx-auto">
              {post.body.map((paragraph, index) => (
                <motion.p
                  key={index}
                  className="font-body text-body-base text-text-secondary leading-relaxed mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                >
                  {paragraph}
                </motion.p>
              ))}

              <div className="mt-12 pt-8 border-t border-border">
                <p className="font-body text-body-sm text-text-secondary mb-4">
                  Want this working in your business?
                </p>
                <Link href="/#contact">
                  <Button variant="primary">Let&apos;s Work Together</Button>
                </Link>
              </div>
            </div>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
