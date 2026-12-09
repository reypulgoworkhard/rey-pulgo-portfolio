'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { aiWorkflowsContent } from '@/data/portfolio';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { cn } from '@/lib/utils';

export function AIWorkflows() {
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  const handleCardClick = (platformId: string) => {
    setExpandedCard(expandedCard === platformId ? null : platformId);
  };

  return (
    <section
      id="ai"
      className="relative py-20 lg:py-32"
      aria-labelledby="ai-heading"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-3"
          style={{
            backgroundImage: `
              linear-gradient(rgba(245, 93, 10, 0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(245, 93, 10, 0.05) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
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
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            AI-Enhanced Workflows
          </span>
          <h2 id="ai-heading" className="font-heading text-display-xl font-bold text-text-primary mb-6">
            AI Platforms I Use to <span className="text-accent">Accelerate Delivery</span>
          </h2>
          <p className="font-body text-body-lg text-text-secondary leading-relaxed">
            {aiWorkflowsContent.intro}
          </p>
        </motion.div>

        {/* Platform Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16 lg:mb-20">
          {aiWorkflowsContent.platforms.map((platform, index) => (
            <motion.div
              key={platform.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
            >
              <Card
                variant="default"
                padding="lg"
                hover
                className={cn(
                  'h-full group relative overflow-hidden cursor-pointer transition-all duration-normal',
                  expandedCard === platform.id && 'ring-2 ring-accent/50 shadow-[0_0_40px_rgba(245,93,10,0.15)] z-10'
                )}
                onClick={() => handleCardClick(platform.id)}
              >
                {/* Accent Top Border */}
                <motion.div
                  className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent to-amber-500"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: expandedCard === platform.id ? 1 : 0 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  style={{ transformOrigin: 'left' }}
                />

                <CardHeader className="mb-6">
                  <div className={cn(
                    'w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-all duration-normal overflow-hidden',
                    'group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(245,93,10,0.3)]',
                    platform.logo ? 'bg-white p-2' : platform.iconBg
                  )}>
                    {platform.logo ? (
                      <img
                        src={platform.logo}
                        alt={`${platform.name} logo`}
                        width={40}
                        height={40}
                        loading="lazy"
                        className="w-10 h-10 object-contain"
                      />
                    ) : (
                      <svg className="w-7 h-7 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={platform.icon} />
                      </svg>
                    )}
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <CardTitle className="text-display-md group-hover:text-accent transition-colors duration-fast">
                        {platform.name}
                      </CardTitle>
                      <CardDescription className="text-body-base mt-1">
                        {platform.category}
                      </CardDescription>
                    </div>
                    <motion.div
                      className="w-8 h-8 rounded-lg bg-primary-secondary border border-border flex items-center justify-center transition-all duration-fast group-hover:border-accent group-hover:bg-accent/10"
                      animate={{ rotate: expandedCard === platform.id ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <svg className="w-4 h-4 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </motion.div>
                  </div>
                </CardHeader>

                <CardContent>
                  <p className="font-body text-body-base text-text-secondary mb-5 leading-relaxed">
                    {platform.description}
                  </p>

                  {/* Use Cases */}
                  <div className="space-y-2 mb-5">
                    <h4 className="font-heading text-display-xs font-semibold text-text-primary uppercase tracking-wider text-text-muted">
                      Use Cases
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {platform.useCases.slice(0, 4).map((useCase, uIndex) => (
                        <motion.span
                          key={`${platform.id}-usecase-${uIndex}`}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: 0.2 + uIndex * 0.05 }}
                          className="px-3 py-1.5 rounded-full bg-primary-secondary border border-border text-text-secondary font-body text-sm hover:border-accent hover:text-accent transition-colors duration-fast"
                        >
                          {useCase}
                        </motion.span>
                      ))}
                      {platform.useCases.length > 4 && (
                        <motion.span
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: 0.4 }}
                          className="px-3 py-1.5 rounded-full bg-primary-secondary border border-border text-text-muted font-body text-sm"
                        >
                          +{platform.useCases.length - 4} more
                        </motion.span>
                      )}
                    </div>
                  </div>

                  {/* Expandable Content */}
                  <AnimatePresence>
                    {expandedCard === platform.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 border-t border-border space-y-4">
                          {/* Full Use Cases */}
                          <div>
                            <h4 className="font-heading text-display-xs font-semibold text-text-primary mb-3 uppercase tracking-wider text-text-muted">
                              All Applications
                            </h4>
                            <div className="grid sm:grid-cols-2 gap-2">
                              {platform.useCases.map((useCase, uIndex) => (
                                <motion.div
                                  key={`${platform.id}-usecase-full-${uIndex}`}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ duration: 0.3, delay: uIndex * 0.05 }}
                                  className="font-body text-body-sm text-text-secondary flex items-center gap-2 p-2 bg-primary-secondary/50 rounded-lg"
                                >
                                  <svg className="w-4 h-4 text-accent flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                  </svg>
                                  {useCase}
                                </motion.div>
                              ))}
                            </div>
                          </div>

                          {/* Sample Prompts */}
                          {platform.samplePrompts && platform.samplePrompts.length > 0 && (
                            <div>
                              <h4 className="font-heading text-display-xs font-semibold text-text-primary mb-3 uppercase tracking-wider text-text-muted">
                                Sample Prompts I Use
                              </h4>
                              <div className="space-y-2">
                                {platform.samplePrompts.map((prompt, pIndex) => (
                                  <motion.div
                                    key={`${platform.id}-prompt-${pIndex}`}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.3, delay: 0.2 + pIndex * 0.05 }}
                                    className="font-body text-body-sm text-text-secondary bg-primary-secondary/50 border border-border rounded-lg p-3 italic"
                                  >
                                    &quot;{prompt}&quot;
                                  </motion.div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Integrations */}
                          {platform.integrations && platform.integrations.length > 0 && (
                            <div>
                              <h4 className="font-heading text-display-xs font-semibold text-text-primary mb-3 uppercase tracking-wider text-text-muted">
                                Key Integrations
                              </h4>
                              <div className="flex flex-wrap gap-2">
                                {platform.integrations.map((integration, iIndex) => (
                                  <motion.span
                                    key={`${platform.id}-integration-${iIndex}`}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.3, delay: 0.4 + iIndex * 0.05 }}
                                    className="px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent font-body text-sm"
                                  >
                                    {integration}
                                  </motion.span>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* ROI Metrics */}
                          {platform.roiMetrics && (
                            <div className="bg-primary-secondary/50 border border-border rounded-xl p-4">
                              <h4 className="font-heading text-display-xs font-semibold text-text-primary mb-3 uppercase tracking-wider text-text-muted flex items-center gap-2">
                                <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                </svg>
                                Measured Impact
                              </h4>
                              <div className="grid grid-cols-2 gap-4">
                                {Object.entries(platform.roiMetrics).map(([key, value]) => (
                                  <motion.div
                                    key={key}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3, delay: 0.5 }}
                                    className="text-center"
                                  >
                                    <div className="font-heading text-display-lg font-bold text-accent">
                                      {value}
                                    </div>
                                    <div className="font-body text-body-sm text-text-secondary mt-1">
                                      {key}
                                    </div>
                                  </motion.div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* AI Philosophy */}
        <motion.div
          className="bg-primary-card border border-border rounded-2xl p-8 lg:p-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <h3 className="font-heading text-display-lg font-bold text-text-primary mb-4">
                My AI Philosophy
              </h3>
              <p className="font-body text-body-lg text-text-secondary leading-relaxed">
                {aiWorkflowsContent.philosophy}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {aiWorkflowsContent.approachTags.map((tag, index) => (
                <motion.span
                  key={`approachtag-${index}`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.05, ease: 'easeOut' }}
                  className="px-4 py-2 rounded-full bg-primary-secondary border border-border text-text-secondary font-body text-body-sm hover:border-accent hover:text-accent transition-colors duration-fast cursor-default"
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}