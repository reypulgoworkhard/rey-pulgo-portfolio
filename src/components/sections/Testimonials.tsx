'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { testimonialsContent } from '@/data/portfolio';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { cn } from '@/lib/utils';

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const testimonials = testimonialsContent.testimonials;
  const totalTestimonials = testimonials.length;
  const visibleCount = 3;

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % totalTestimonials);
  }, [totalTestimonials]);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + totalTestimonials) % totalTestimonials);
  }, [totalTestimonials]);

  const goToSlide = useCallback((index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  }, [currentIndex]);

  const getDisplayIndices = () => {
    const indices = [];
    for (let i = 0; i < visibleCount; i++) {
      indices.push((currentIndex + i) % totalTestimonials);
    }
    return indices;
  };

  const displayIndices = getDisplayIndices();

  return (
    <section
      id="testimonials"
      className="relative py-20 lg:py-32"
      aria-labelledby="testimonials-heading"
    >
      {/* Background Elements */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute top-0 left-1/2 w-[600px] h-[600px] -translate-x-1/2 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="relative section-container">
        {/* Section Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-12 lg:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-card border border-border text-accent text-caption font-medium uppercase tracking-wider mb-6">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            Social Proof
          </span>
          <h2 id="testimonials-heading" className="font-heading text-display-xl font-bold text-text-primary mb-6">
            Trusted by <span className="text-accent">Founders & Operators</span>
          </h2>
          <p className="font-body text-body-lg text-text-secondary leading-relaxed">
            {testimonialsContent.intro}
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="relative">
          {/* Carousel Viewport */}
          <div className="overflow-hidden">
            <motion.div
              className="flex gap-6 lg:gap-8 transition-transform duration-500 ease-out"
              style={{ transform: `translateX(0)` }}
              animate={{ x: 0 }}
            >
              {displayIndices.map((index, displayIndex) => {
                const testimonial = testimonials[index];
                const isCenter = displayIndex === 1;
                return (
                  <motion.div
                    key={testimonial.id}
                    className={cn(
                      'flex-shrink-0 w-full md:w-1/2 lg:w-1/3',
                      isCenter && 'scale-105 z-10'
                    )}
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: isCenter ? 1.02 : 1, y: 0 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                  >
                    <Card
                      variant="elevated"
                      padding="lg"
                      hover
                      className={cn(
                        'h-full transition-all duration-300',
                        isCenter ? 'ring-1 ring-accent/30 shadow-[0_0_40px_rgba(245,93,10,0.1)]' : ''
                      )}
                    >
                      <CardContent className="space-y-5">
                        {/* Quote */}
                        <div className="relative">
                          <svg
                            className="absolute -top-4 -left-2 w-10 h-10 text-accent/20"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                          >
                            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609v7.391h-8.983zM5.983 21v-7.391c0-5.704 3.731-9.57 8.983-10.609v7.391H5.983z" />
                          </svg>
                          <p className="font-body text-body-lg text-text-primary leading-relaxed relative z-10">
                            &ldquo;{testimonial.quote}&rdquo;
                          </p>
                        </div>

                        {/* Rating */}
                        <div className="flex items-center gap-1" aria-label={`${testimonial.rating} out of 5 stars`}>
                          {Array.from({ length: 5 }).map((_, i) => (
                            <svg
                              key={i}
                              className={cn('w-5 h-5', i < testimonial.rating ? 'text-accent fill-current' : 'text-border')}
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                            </svg>
                          ))}
                        </div>

                        {/* Author Info */}
                        <div className="flex items-center gap-4 pt-2 border-t border-border">
                          <div className="relative w-12 h-12 flex-shrink-0">
                            {testimonial.avatar ? (
                              <img
                                src={testimonial.avatar}
                                alt={`${testimonial.author} — ${testimonial.role}, ${testimonial.company}`}
                                width={48}
                                height={48}
                                className="w-full h-full rounded-full object-cover ring-2 ring-accent/30"
                                loading="lazy"
                              />
                            ) : (
                              <div className="w-full h-full rounded-full bg-gradient-to-br from-accent/30 to-accent/10 flex items-center justify-center ring-2 ring-accent/30">
                                <span className="font-heading text-display-sm font-bold text-accent">
                                  {testimonial.author.charAt(0)}
                                </span>
                              </div>
                            )}
                          </div>
                          <div>
                            <CardTitle className="text-display-xs mb-1">{testimonial.author}</CardTitle>
                            <p className="font-body text-body-sm text-text-secondary">
                              {testimonial.role}, {testimonial.company}
                            </p>
                            <p className="font-body text-caption text-text-muted">{testimonial.industry}</p>
                          </div>
                        </div>

                        {/* Key Metrics */}
                        {testimonial.metrics && (
                          <div className="flex flex-wrap gap-2 pt-2">
                            {Object.entries(testimonial.metrics).map(([key, value], mIndex) => (
                              <span
                                key={`${testimonial.id}-metric-${mIndex}`}
                                className="px-3 py-1 rounded-full bg-primary-secondary border border-border text-text-secondary font-body text-xs"
                              >
                                <span className="font-semibold text-text-primary mr-1">{value}</span>
                                {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                              </span>
                            ))}
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          {/* Navigation Arrows */}
          <div className="flex justify-center gap-4 mt-10">
            <motion.button
              onClick={prevSlide}
              className="btn-ghost w-12 h-12 p-0 flex items-center justify-center rounded-full"
              aria-label="Previous testimonial"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>

            {/* Dots Indicator */}
            <div className="flex items-center gap-2" role="tablist" aria-label="Testimonial navigation">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => goToSlide(index)}
                  role="tab"
                  aria-selected={index === currentIndex}
                  aria-label={`Go to testimonial ${index + 1}`}
                  className={cn(
                    'w-2.5 h-2.5 rounded-full transition-all duration-fast',
                    index === currentIndex
                      ? 'bg-accent w-8'
                      : 'bg-border hover:bg-text-muted'
                  )}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                />
              ))}
            </div>

            <motion.button
              onClick={nextSlide}
              className="btn-ghost w-12 h-12 p-0 flex items-center justify-center rounded-full"
              aria-label="Next testimonial"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>
        </div>

        {/* Trust Indicators */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16 lg:mt-20 pt-12 lg:pt-16 border-t border-border"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
        >
          {testimonialsContent.trustIndicators.map((indicator, index) => (
            <motion.div
              key={indicator.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.1, ease: 'easeOut' }}
              className="text-center"
            >
              <div className="font-heading text-display-xl font-bold text-accent mb-2">
                {indicator.value}
              </div>
              <div className="font-body text-body-base text-text-secondary">
                {indicator.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}