'use client';

import { motion } from 'framer-motion';
import { aboutContent, personalInfo } from '@/data/portfolio';
import { Card, CardContent } from '@/components/ui/Card';
import { cn } from '@/lib/utils';

export function About() {
  return (
    <section
      id="about"
      className="relative py-20 lg:py-32"
      aria-labelledby="about-heading"
    >
      {/* Background Accent */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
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
            About Me
          </span>
          <h2 id="about-heading" className="font-heading text-display-xl font-bold text-text-primary mb-6">
            Business Operations & <span className="text-accent">Digital Solutions</span> Professional
          </h2>
          <p className="font-body text-body-lg text-text-secondary leading-relaxed">
            {aboutContent.intro}
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Column - Story & Philosophy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="space-y-8">
              {aboutContent.story.map((paragraph, index) => (
                <motion.p
                  key={index}
                  className="font-body text-body-lg text-text-secondary leading-relaxed"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
                >
                  {paragraph}
                </motion.p>
              ))}

              {/* Philosophy Cards */}
              <div className="grid sm:grid-cols-2 gap-4 mt-4">
                {aboutContent.philosophy.map((item, index) => (
                  <motion.div
                    key={`philosophy-${index}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.1, ease: 'easeOut' }}
                  >
                    <Card variant="outlined" padding="md" hover>
                      <CardContent>
                        <h3 className="font-heading text-display-sm font-semibold text-text-primary mb-2">
                          {item.title}
                        </h3>
                        <p className="font-body text-body-base text-text-secondary">
                          {item.description}
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column - Value Props & Personal Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            {/* Value Proposition Cards */}
            <div className="space-y-4 mb-10">
              {aboutContent.valueProps.map((prop, index) => (
                <motion.div
                  key={`valueprop-${index}`}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
                >
                  <Card variant="default" padding="md" hover className="group">
                    <CardContent className="flex items-start gap-4">
                      <div className={cn(
                        'w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-normal',
                        'group-hover:scale-110',
                        prop.iconBg
                      )}>
                        <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={prop.icon} />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-heading text-display-sm font-semibold text-text-primary mb-1">
                          {prop.title}
                        </h3>
                        <p className="font-body text-body-base text-text-secondary">
                          {prop.description}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Personal Details */}
            <Card variant="elevated" padding="lg">
              <h3 className="font-heading text-display-md font-semibold text-text-primary mb-6 flex items-center gap-2">
                <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Quick Facts
              </h3>
              <div className="grid grid-cols-2 gap-6">
                {aboutContent.personalDetails.map((detail, index) => (
                  <motion.div
                    key={`detail-${index}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.6 + index * 0.08, ease: 'easeOut' }}
                  >
                    <div className="text-text-muted font-body text-caption uppercase tracking-wider mb-1">
                      {detail.label}
                    </div>
                    <div className="font-body text-body-lg font-medium text-text-primary">
                      {detail.value}
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>

        {/* What Drives Me Section */}
        <motion.div
          className="mt-16 lg:mt-24"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="bg-primary-card border border-border rounded-2xl p-8 lg:p-12">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="max-w-2xl">
                <h3 className="font-heading text-display-lg font-bold text-text-primary mb-4">
                  What Drives My Work
                </h3>
                <p className="font-body text-body-lg text-text-secondary leading-relaxed">
                  {aboutContent.drivingForce}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                {aboutContent.drivingTags.map((tag, index) => (
                  <motion.span
                    key={`drivetag-${index}`}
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
          </div>
        </motion.div>
      </div>
    </section>
  );
}