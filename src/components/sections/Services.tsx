'use client';

import { motion } from 'framer-motion';
import { servicesContent } from '@/data/portfolio';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { cn } from '@/lib/utils';

export function Services() {
  return (
    <section
      id="services"
      className="relative py-20 lg:py-32"
      aria-labelledby="services-heading"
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
            What I Do
          </span>
          <h2 id="services-heading" className="font-heading text-display-xl font-bold text-text-primary mb-6">
            Services That <span className="text-accent">Move Business Forward</span>
          </h2>
          <p className="font-body text-body-lg text-text-secondary leading-relaxed">
            {servicesContent.intro}
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {servicesContent.services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
            >
              <Card variant="default" padding="lg" hover className="h-full group relative overflow-hidden">
                {/* Accent Top Border */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-normal" />

                <CardHeader>
                  <div className={cn(
                    'w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-normal',
                    'group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(245,93,10,0.3)]',
                    service.iconBg
                  )}>
                    <svg className="w-7 h-7 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={service.icon} />
                    </svg>
                  </div>
                  <CardTitle className="text-display-md group-hover:text-accent transition-colors duration-fast">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-body-lg">
                    {service.shortDescription}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-5">
                  {/* Key Deliverables */}
                  <div>
                    <h4 className="font-heading text-display-xs font-semibold text-text-primary mb-3 uppercase tracking-wider text-text-muted">
                      Key Deliverables
                    </h4>
                    <ul className="space-y-2">
                      {service.deliverables.slice(0, 5).map((deliverable, dIndex) => (
                        <motion.li
                          key={`${service.id}-deliverable-${dIndex}`}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: 0.3 + dIndex * 0.05 }}
                          className="font-body text-body-base text-text-secondary flex items-start gap-3 group-hover:text-text-primary transition-colors"
                        >
                          <svg className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {deliverable}
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Tools & Platforms */}
                  <div className="pt-4 border-t border-border">
                    <h4 className="font-heading text-display-xs font-semibold text-text-primary mb-3 uppercase tracking-wider text-text-muted">
                      Tools & Platforms
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {service.tools.map((tool, tIndex) => (
                        <motion.span
                          key={`${service.id}-tool-${tIndex}`}
                          initial={{ opacity: 0, scale: 0.9 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: 0.5 + tIndex * 0.05 }}
                          className="px-3 py-1 rounded-full bg-primary-secondary border border-border text-text-secondary font-body text-capitalize text-capitalize hover:border-accent hover:text-accent transition-colors duration-fast"
                        >
                          {tool}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-16 lg:mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
        >
          <p className="font-body text-body-lg text-text-secondary mb-6 max-w-2xl mx-auto">
            Need something tailored? I customize every engagement to your business context, goals, and budget.
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-primary inline-flex items-center gap-2 text-body-lg px-8 py-4"
          >
            Let&apos;s Discuss Your Needs <span aria-hidden="true">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}