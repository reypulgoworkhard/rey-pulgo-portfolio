'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { processContent } from '@/data/portfolio';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { cn } from '@/lib/utils';

/**
 * Hook to detect if the current viewport is mobile (below lg breakpoint: 1024px)
 */
function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState(true); // Default to true for SSR safety

  useEffect(() => {
    const checkMobile = () => {
      // lg breakpoint is 1024px in Tailwind
      setIsMobile(window.innerWidth < 1024);
    };

    // Initial check
    checkMobile();

    // Listen for resize
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return isMobile;
}

export function Process() {
  const isMobile = useIsMobile();
  return (
    <section
      id="process"
      className="relative py-20 lg:py-32"
      aria-labelledby="process-heading"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/3 rounded-full blur-3xl" />
        {/* Connecting Lines Pattern */}
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(90deg, rgba(245, 93, 10, 0.03) 1px, transparent 1px),
            linear-gradient(rgba(245, 93, 10, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px',
        }} />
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
            <svg className="w-4 h-4 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            How I Work
          </span>
          <h2 id="process-heading" className="font-heading text-display-xl font-bold text-text-primary mb-6">
            A Proven <span className="text-accent">5-Step Process</span>
          </h2>
          <p className="font-body text-body-lg text-text-secondary leading-relaxed">
            {processContent.intro}
          </p>
        </motion.div>

        {/* Process Steps - Conditionally render based on viewport */}
        {!isMobile ? (
          <motion.div
            className="relative"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            {/* Connecting Line */}
            <div className="absolute top-20 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-accent/30 to-transparent" aria-hidden="true" />

            <div className="flex items-start justify-between relative z-10">
              {processContent.steps.map((step, index) => (
                <motion.div
                  key={`process-step-${step.number}`}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1, ease: 'easeOut' }}
                  whileHover={{ scale: 1.05, boxShadow: '0px 10px 20px rgba(0,0,0,0.1)', transition: { duration: 0.3 } }}
                  className="relative flex flex-col items-center w-1/5 px-2"
                >
                  {/* Step Number Circle */}
                  <div className="relative z-10 mb-6">
                    <motion.div
                      className={cn(
                        'w-16 h-16 rounded-full flex items-center justify-center border-4 transition-all duration-normal',
                        'group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(245,93,10,0.3)]',
                        step.iconBg
                      )}
                      whileHover={{ scale: 1.1 }}
                    >
                      <span className="font-heading text-display-lg font-bold text-accent">
                        {step.number}
                      </span>
                    </motion.div>

                    {/* Pulse Ring for Active Step */}
                    <motion.div
                      className="absolute -inset-2 rounded-full border-2 border-accent/50"
                      animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                      transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
                    />
                  </div>

                  {/* Step Card */}
                  <Card variant="default" padding="lg" hover className="w-full group text-center relative transition-transform duration-300 hover:scale-[1.02] hover:shadow-lg">
                    <CardHeader className="mb-4">
                      <div className={cn(
                        'w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 transition-all duration-normal',
                        'group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(245,93,10,0.3)]',
                        step.iconBg
                      )}>
                        <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={step.icon} />
                        </svg>
                      </div>
                      <CardTitle className="text-display-md group-hover:text-accent transition-colors duration-fast">
                        {step.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="font-body text-body-base text-text-secondary leading-relaxed mb-5">
                        {step.description}
                      </p>

                      {/* Deliverables */}
                      <div className="text-left">
                        <h4 className="font-heading text-display-xs font-semibold text-text-primary mb-3 uppercase tracking-wider text-text-muted flex items-center justify-center gap-2">
                          <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                          </svg>
                          Deliverables
                        </h4>
                        <ul className="space-y-2 text-left">
                          {step.deliverables.map((deliverable, dIndex) => (
                            <motion.li
                              key={`deliverable-${dIndex}`}
                              initial={{ opacity: 0, x: -10 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.3, delay: 0.4 + dIndex * 0.08 }}
                              className="font-body text-body-sm text-text-secondary flex items-center gap-2 p-2 bg-primary-secondary/50 rounded-lg hover:bg-primary-secondary transition-colors"
                            >
                              <svg className="w-4 h-4 text-accent flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                              {deliverable}
                            </motion.li>
                          ))}
                        </ul>
                      </div>

                      {/* Duration */}
                      <div className="mt-5 pt-4 border-t border-border flex items-center justify-center gap-2 text-text-muted font-body text-sm">
                        <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{step.duration}</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            {processContent.steps.map((step, index) => (
              <motion.div
                key={`process-step-${step.number}`}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1, ease: 'easeOut' }}
              >
                <Card variant="default" padding="lg" hover className="group relative overflow-hidden">
                  <div className="flex items-start gap-4 sm:gap-6">
                    {/* Step Number */}
                    <div className="relative flex-shrink-0">
                      <div className={cn(
                        'w-16 h-16 rounded-full flex items-center justify-center border-4 transition-all duration-normal',
                        'group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(245,93,10,0.3)]',
                        step.iconBg
                      )}>
                        <span className="font-heading text-display-lg font-bold text-accent">
                          {step.number}
                        </span>
                      </div>
                      {/* Connecting Line to Next Step */}
                      {index < processContent.steps.length - 1 && (
                        <div className="absolute left-7 top-16 bottom-0 w-0.5 bg-gradient-to-b from-accent/30 to-transparent" />
                      )}
                    </div>

                    {/* Step Content */}
                    <div className="flex-1 min-w-0">
                      <CardHeader className="mb-4">
                        <div className="flex items-center gap-4 mb-3">
                          <div className={cn(
                            'w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-normal',
                            'group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(245,93,10,0.3)]',
                            step.iconBg
                          )}>
                            <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={step.icon} />
                            </svg>
                          </div>
                          <CardTitle className="text-display-md group-hover:text-accent transition-colors duration-fast">
                            {step.title}
                          </CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <p className="font-body text-body-base text-text-secondary leading-relaxed">
                          {step.description}
                        </p>

                        {/* Deliverables */}
                        <div>
                          <h4 className="font-heading text-display-xs font-semibold text-text-primary mb-3 uppercase tracking-wider text-text-muted flex items-center gap-2">
                            <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                            </svg>
                            Deliverables
                          </h4>
                          <ul className="space-y-2">
                            {step.deliverables.map((deliverable, dIndex) => (
                              <motion.li
                                key={`deliverable-${dIndex}`}
                                initial={{ opacity: 0, x: -10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.3, delay: 0.4 + dIndex * 0.08 }}
                                className="font-body text-body-sm text-text-secondary flex items-center gap-2 p-2 bg-primary-secondary/50 rounded-lg hover:bg-primary-secondary transition-colors"
                              >
                                <svg className="w-4 h-4 text-accent flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                {deliverable}
                              </motion.li>
                            ))}
                          </ul>
                        </div>

                        {/* Duration */}
                        <div className="pt-4 border-t border-border flex items-center gap-2 text-text-muted font-body text-sm">
                          <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>{step.duration}</span>
                        </div>
                      </CardContent>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Process Principles */}
        <motion.div
          className="mt-16 lg:mt-24 grid md:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.8, ease: 'easeOut' }}
        >
          {processContent.principles.map((principle, index) => (
            <Card key={`principle-${index}`} variant="outlined" padding="lg" hover className="text-center group">
              <CardContent>
                <div className={cn(
                  'w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-5 transition-all duration-normal',
                  'group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(245,93,10,0.3)]',
                  principle.iconBg
                )}>
                  <svg className="w-7 h-7 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={principle.icon} />
                  </svg>
                </div>
                <CardTitle className="text-display-md mb-3 group-hover:text-accent transition-colors duration-fast">
                  {principle.title}
                </CardTitle>
                <p className="font-body text-body-base text-text-secondary leading-relaxed">
                  {principle.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center mt-16 lg:mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 1, ease: 'easeOut' }}
        >
          <p className="font-body text-body-lg text-text-secondary mb-6 max-w-2xl mx-auto">
            Ready to experience a structured, transparent approach to your business challenges?
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-primary inline-flex items-center gap-2 text-body-lg px-8 py-4"
          >
            Start a Project <span aria-hidden="true">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}