'use client';

import { motion } from 'framer-motion';
import { whyWorkWithMeContent } from '@/data/portfolio';
import { Card, CardContent } from '@/components/ui/Card';
import { cn } from '@/lib/utils';

export function WhyWorkWithMe() {
  return (
    <section
      id="why"
      className="relative py-20 lg:py-32"
      aria-labelledby="why-heading"
    >
      {/* Background Elements */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/3 rounded-full blur-3xl" />
      </div>

      <div className="relative section-container">
        {/* Section Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-card border border-border text-accent text-caption font-medium uppercase tracking-wider mb-6">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            Why Choose Me
          </span>
          <h2 id="why-heading" className="font-heading text-display-xl font-bold text-text-primary mb-6">
            <span className="text-accent">Six Reasons</span> Clients Keep Coming Back
          </h2>
          <p className="font-body text-body-lg text-text-secondary leading-relaxed">
            {whyWorkWithMeContent.intro}
          </p>
        </motion.div>

        {/* Value Props Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {whyWorkWithMeContent.valueProps.map((prop, index) => (
            <motion.div
              key={prop.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
            >
              <Card variant="default" padding="lg" hover className="h-full group relative overflow-hidden">
                {/* Number Badge */}
                <div className="absolute top-6 right-6 w-16 h-16 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center">
                  <span className="font-heading text-display-lg font-bold text-accent">
                    {prop.number.toString().padStart(2, '0')}
                  </span>
                </div>

                {/* Accent Top Border */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-normal" />

                <CardContent className="relative z-10">
                  <div className={cn(
                    'w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-normal',
                    'group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(245,93,10,0.3)]',
                    prop.iconBg
                  )}>
                    <svg className="w-7 h-7 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={prop.icon} />
                    </svg>
                  </div>

                  <h3 className="font-heading text-display-md font-semibold text-text-primary mb-3 group-hover:text-accent transition-colors duration-fast">
                    {prop.title}
                  </h3>

                  <p className="font-body text-body-base text-text-secondary leading-relaxed mb-6">
                    {prop.description}
                  </p>

                  {/* Evidence/Proof Points */}
                  <div className="pt-4 border-t border-border">
                    <h4 className="font-heading text-display-xs font-semibold text-text-primary mb-3 uppercase tracking-wider text-text-muted">
                      Evidence
                    </h4>
                    <ul className="space-y-2">
                      {prop.evidence.map((evidence, eIndex) => (
                        <motion.li
                          key={`valueprop-${prop.number}-evidence-${eIndex}`}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: 0.3 + eIndex * 0.08 }}
                          className="font-body text-body-sm text-text-secondary flex items-start gap-2 group-hover:text-text-primary transition-colors"
                        >
                          <svg className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {evidence}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Differentiator Statement */}
        <motion.div
          className="mt-16 lg:mt-24 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
        >
          <div className="bg-primary-card border border-border rounded-2xl p-8 lg:p-12 max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-6">
              <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span className="font-heading text-display-xs font-semibold text-accent uppercase tracking-wider">
                The Difference
              </span>
            </div>
            <blockquote className="font-body text-body-xl lg:text-display-sm text-text-secondary leading-relaxed max-w-3xl mx-auto">
              &ldquo;{whyWorkWithMeContent.differentiator}&rdquo;
            </blockquote>
            <p className="font-body text-body-base text-text-muted mt-6">
              &mdash; {whyWorkWithMeContent.differentiatorAttribution}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}