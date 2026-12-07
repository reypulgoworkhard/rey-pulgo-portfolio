'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { testimonialsContent } from '@/data/portfolio';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const testimonials = testimonialsContent.testimonials;
  const active = testimonials[activeIndex];

  return (
    <section
      id="testimonials"
      className="relative py-20 lg:py-32"
      aria-labelledby="testimonials-heading"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/3 rounded-full blur-3xl" />
      </div>

      <div className="relative section-container">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-card border border-border text-accent text-caption font-medium uppercase tracking-wider mb-6">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            Testimonials
          </span>
          <h2 id="testimonials-heading" className="font-heading text-display-xl font-bold text-text-primary mb-6">
            What Clients <span className="text-accent">Say</span>
          </h2>
          <p className="font-body text-body-lg text-text-secondary leading-relaxed">
            {testimonialsContent.intro}
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              <Card variant="elevated" padding="lg" className="text-center">
                {/* Quote mark */}
                <div className="font-heading text-6xl text-accent/30 leading-none mb-4" aria-hidden="true">
                  &ldquo;
                </div>
                <blockquote className="font-body text-body-lg text-text-primary leading-relaxed mb-8">
                  {active.quote}
                </blockquote>

                {/* Author with avatar (48x48, lazy) */}
                <div className="flex items-center justify-center gap-4 mb-8">
                  <img
                    src={active.avatar}
                    alt={`${active.name} avatar`}
                    width={48}
                    height={48}
                    loading="lazy"
                    className="w-12 h-12 rounded-full object-cover border border-border"
                  />
                  <div className="text-left">
                    <p className="font-heading text-display-sm font-semibold text-text-primary">
                      {active.name}
                    </p>
                    <p className="font-body text-body-sm text-text-muted">
                      {active.role}
                    </p>
                  </div>
                </div>

                {/* Rating + project link */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <div className="flex items-center gap-1" aria-label={`${active.rating} out of 5 stars`}>
                    {Array.from({ length: active.rating }).map((_, i) => (
                      <svg key={i} className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 2l2.9 6.26L21.5 9.27l-4.75 4.13L17.9 20 12 16.55 6.1 20l1.15-6.6L2.5 9.27l6.6-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>
                  <a
                    href={`/case-studies/${active.projectSlug}/`}
                    className="font-body text-body-sm text-accent hover:underline"
                  >
                    Read the {active.project} case study →
                  </a>
                </div>
              </Card>
            </motion.div>
          </AnimatePresence>

          {/* Carousel controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setActiveIndex((activeIndex - 1 + testimonials.length) % testimonials.length)}
              aria-label="Previous testimonial"
            >
              ←
            </Button>
            <div className="flex items-center gap-2">
              {testimonials.map((t, index) => (
                <button
                  key={`dot-${t.id}`}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show testimonial from ${t.name}`}
                  className={cn(
                    'w-2.5 h-2.5 rounded-full transition-colors duration-fast',
                    index === activeIndex ? 'bg-accent' : 'bg-border hover:bg-text-muted'
                  )}
                />
              ))}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setActiveIndex((activeIndex + 1) % testimonials.length)}
              aria-label="Next testimonial"
            >
              →
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
