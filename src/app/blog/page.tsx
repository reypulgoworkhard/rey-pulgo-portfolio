'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ServiceWorkerRegister } from '@/components/layout/ServiceWorkerRegister';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { blogContent } from '@/data/blog';
import { formatDate } from '@/lib/utils';

export default function BlogPage() {
  const posts = [...blogContent.posts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  return (
    <>
      <Navbar />
      <ServiceWorkerRegister />
      <main id="main-content" className="pt-16 sm:pt-20">
        {/* Page Header */}
        <section className="relative py-16 lg:py-24 overflow-hidden">
          <div className="absolute inset-0" aria-hidden="true">
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
          </div>
          <motion.div
            className="relative section-container text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="inline-flex items-center px-4 py-2 rounded-full bg-primary-card border border-border text-accent text-caption font-medium uppercase tracking-wider mb-6">
              Insights
            </span>
            <h1 className="font-heading text-display-xl font-bold text-text-primary mb-6">
              Notes from the <span className="text-accent">Field</span>
            </h1>
            <p className="font-body text-body-lg text-text-secondary leading-relaxed">
              {blogContent.intro}
            </p>
          </motion.div>
        </section>

        {/* Posts */}
        <section className="relative pb-20 lg:pb-32">
          <div className="section-container">
            <div className="grid md:grid-cols-2 gap-6">
              {posts.map((post, index) => (
                <motion.div
                  key={post.slug}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
                >
                  <Link href={`/blog/${post.slug}/`} className="group block h-full">
                    <Card padding="lg" className="h-full transition-colors duration-fast group-hover:border-accent/40">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent font-body text-caption font-medium">
                          {post.category}
                        </span>
                        <span className="font-body text-caption text-text-muted">
                          {post.readTime}
                        </span>
                      </div>
                      <h2 className="font-heading text-display-md font-semibold text-text-primary mb-3 group-hover:text-accent transition-colors">
                        {post.title}
                      </h2>
                      <p className="font-body text-body-sm text-text-secondary leading-relaxed mb-4">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="font-body text-caption text-text-muted">
                          {formatDate(post.publishedAt)} · {post.author}
                        </span>
                        <span className="font-body text-caption font-medium text-accent">
                          Read →
                        </span>
                      </div>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-16 text-center">
              <p className="font-body text-body-lg text-text-secondary mb-6">
                Want this kind of thinking on your operations?
              </p>
              <Link href="/#contact">
                <Button variant="primary" size="lg">
                  Let&apos;s Work Together
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
