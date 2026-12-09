'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Card, CardContent } from '@/components/ui/Card';
import { caseStudiesContent, testimonialsContent } from '@/data/portfolio';

type CaseStudy = (typeof caseStudiesContent.caseStudies)[number];

export default function CaseStudyClient({ caseStudy }: { caseStudy: CaseStudy }) {
  const testimonial = testimonialsContent.testimonials.find((t) => t.id === caseStudy.testimonialId);

  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen pt-16">
        {/* Hero */}
        <section className="relative py-16 lg:py-24" aria-labelledby="case-study-title">
          <div className="absolute inset-0" aria-hidden="true">
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
          </div>
          <div className="relative section-container">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="max-w-4xl"
            >
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 text-accent font-body text-body-sm mb-6 hover:underline"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to projects
              </Link>

              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full bg-primary-card border border-border text-accent font-body text-caption font-medium uppercase tracking-wider">
                  {caseStudy.category}
                </span>
                <span className="px-3 py-1 rounded-full bg-primary-card border border-border text-text-secondary font-body text-caption">
                  {caseStudy.industry}
                </span>
                {caseStudy.featured && (
                  <span className="px-3 py-1 rounded-full bg-accent/20 border border-accent/30 text-accent font-body text-caption">
                    Featured
                  </span>
                )}
              </div>

              <h1 id="case-study-title" className="font-heading text-display-xl lg:text-display-2xl font-bold text-text-primary mb-4">
                {caseStudy.title}
              </h1>
              <p className="font-body text-body-lg text-text-secondary leading-relaxed max-w-3xl">
                {caseStudy.challenge}
              </p>

              {/* Quick stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
                {caseStudy.metrics.map((metric, i) => (
                  <motion.div
                    key={metric.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.1, ease: 'easeOut' }}
                    className={`rounded-xl p-4 border ${
                      metric.highlight
                        ? 'bg-accent/10 border-accent/30'
                        : 'bg-primary-card/60 border-border'
                    }`}
                  >
                    <div className={`font-heading text-display-md font-bold ${metric.highlight ? 'text-accent' : 'text-text-primary'}`}>
                      {metric.value}
                    </div>
                    <div className="font-body text-caption text-text-muted mt-1">{metric.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Body */}
        <section className="py-16 lg:py-24" aria-label="Case study details">
          <div className="section-container max-w-4xl">
            <Card variant="default" padding="lg">
              <CardContent className="space-y-10">
                {/* Approach */}
                <div>
                  <h2 className="font-heading text-display-sm font-bold text-text-primary mb-4">
                    The Approach
                  </h2>
                  <p className="font-body text-body-base text-text-secondary leading-relaxed">
                    {caseStudy.approach}
                  </p>
                </div>

                {/* Process Steps */}
                <div>
                  <h2 className="font-heading text-display-sm font-bold text-text-primary mb-6">
                    Process
                  </h2>
                  <ol className="space-y-4">
                    {caseStudy.processSteps.map((step, i) => (
                      <motion.li
                        key={step.title}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: 0.4, delay: i * 0.08, ease: 'easeOut' }}
                        className="flex gap-4"
                      >
                        <span className="flex-shrink-0 w-8 h-8 rounded-full bg-accent/15 border border-accent/30 text-accent font-heading text-caption font-bold flex items-center justify-center">
                          {i + 1}
                        </span>
                        <div>
                          <h3 className="font-heading text-body-base font-semibold text-text-primary mb-1">
                            {step.title}
                          </h3>
                          <p className="font-body text-body-sm text-text-secondary leading-relaxed">
                            {step.description}
                          </p>
                        </div>
                      </motion.li>
                    ))}
                  </ol>
                </div>

                {/* Results */}
                <div>
                  <h2 className="font-heading text-display-sm font-bold text-text-primary mb-4">
                    Results
                  </h2>
                  <ul className="space-y-2">
                    {caseStudy.results.map((result, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 font-body text-body-base text-text-secondary"
                      >
                        <svg
                          className="w-5 h-5 text-accent flex-shrink-0 mt-0.5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {result}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Key Takeaway */}
                <div className="rounded-xl bg-accent/5 border border-accent/20 p-6">
                  <div className="font-heading text-body-base font-semibold text-accent mb-2">
                    Key Takeaway
                  </div>
                  <p className="font-body text-body-base text-text-primary leading-relaxed">
                    {caseStudy.keyTakeaway}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Meta row */}
            <div className="flex flex-wrap gap-4 mt-8 font-body text-body-sm text-text-muted">
              <span>Client: <span className="text-text-secondary">{caseStudy.client}</span></span>
              <span>Timeline: <span className="text-text-secondary">{caseStudy.timeline}</span></span>
              <span>Investment: <span className="text-text-secondary">{caseStudy.investment}</span></span>
            </div>

            {/* Technologies */}
            <div className="mt-6">
              <h3 className="font-heading text-body-base font-semibold text-text-primary mb-3">
                Technologies
              </h3>
              <div className="flex flex-wrap gap-2">
                {caseStudy.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-full bg-primary-card border border-border text-text-secondary font-body text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Testimonial */}
            {testimonial && (
              <Card variant="elevated" padding="lg" className="mt-10">
                <CardContent>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent/30 to-accent/10 flex items-center justify-center flex-shrink-0 ring-2 ring-accent/30">
                      <span className="font-heading text-display-sm font-bold text-accent">
                        {testimonial.author.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="font-body text-body-base text-text-primary leading-relaxed mb-2">
                        &ldquo;{testimonial.quote}&rdquo;
                      </p>
                      <p className="font-body text-body-sm text-text-secondary">
                        {testimonial.role}, {testimonial.company}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* CTA */}
            <div className="text-center mt-16">
              <Link
                href="/#contact"
                className="btn-primary text-body-base"
              >
                Start a similar project
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
