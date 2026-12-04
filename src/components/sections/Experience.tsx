'use client';

import { motion } from 'framer-motion';
import { experienceContent } from '@/data/portfolio';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { cn, formatDate } from '@/lib/utils';

export function Experience() {
  return (
    <section
      id="experience"
      className="relative py-20 lg:py-32"
      aria-labelledby="experience-heading"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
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
            <svg className="w-4 h-4 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Professional Journey
          </span>
          <h2 id="experience-heading" className="font-heading text-display-xl font-bold text-text-primary mb-6">
            Experience That <span className="text-accent">Spans Industries</span>
          </h2>
          <p className="font-body text-body-lg text-text-secondary leading-relaxed">
            {experienceContent.intro}
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent/50 via-border to-accent/50" aria-hidden="true" />

          <div className="space-y-12 lg:space-y-16">
            {experienceContent.roles.map((role, index) => (
              <motion.div
                key={`${role.company}-${role.title}-${role.startDate}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
                className={cn(
                  'relative',
                  'lg:flex lg:items-center',
                  index % 2 === 0 ? 'lg:justify-start' : 'lg:justify-end'
                )}
              >
                {/* Timeline Dot */}
                <div className="absolute left-8 lg:left-1/2 top-4 -translate-x-1/2 z-10 flex flex-col items-center">
                  <motion.div
                    className={cn(
                      'w-4 h-4 rounded-full border-4 border-primary transition-all duration-normal',
                      role.current ? 'bg-accent border-accent animate-pulse-ring' : 'bg-primary-card border-border'
                    )}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
                  />
                  <span className="font-body text-caption text-text-muted mt-1 whitespace-nowrap lg:hidden">
                    {formatDate(role.startDate)} - {role.current ? 'Present' : (role.endDate ? formatDate(role.endDate) : 'Present')}
                  </span>
                </div>

                {/* Date Label (Desktop) */}
                <div className="hidden lg:block lg:w-1/2 lg:pr-12 lg:text-right lg:pl-0 flex items-center justify-end min-h-[100px]">
                  <div className="w-40 text-right">
                    <time className="font-body text-body-sm text-accent font-medium">
                      {formatDate(role.startDate)} &mdash; {role.current ? 'Present' : (role.endDate ? formatDate(role.endDate) : 'Present')}
                    </time>
                    <div className="font-body text-caption text-text-muted mt-1">
                      {role.duration}
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className={cn(
                  'lg:w-1/2 relative z-10',
                  index % 2 === 0 ? 'lg:pl-12 lg:pr-0' : 'lg:pr-12 lg:pl-0'
                )}>
                  <Card variant="default" padding="lg" hover className="group relative">
                    {/* Company Badge */}
                    <div className="mb-4">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-secondary border border-border text-text-secondary font-body text-capitalize text-capitalize">
                        <span className="w-2 h-2 rounded-full bg-accent" />
                        {role.type}
                      </span>
                    </div>

                    <CardHeader className="mb-4">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div>
                          <CardTitle className="text-display-md group-hover:text-accent transition-colors duration-fast">
                            {role.title}
                          </CardTitle>
                          <p className="font-body text-body-lg text-text-secondary mt-1">
                            {role.company}
                          </p>
                        </div>
                        {role.location && (
                          <div className="flex items-center gap-1 text-text-muted font-body text-body-sm whitespace-nowrap flex-shrink-0">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            {role.location}
                          </div>
                        )}
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-5">
                      {/* Description */}
                      <p className="font-body text-body-base text-text-secondary leading-relaxed">
                        {role.description}
                      </p>

                      {/* Key Achievements */}
                      <div>
                        <h4 className="font-heading text-display-xs font-semibold text-text-primary mb-3 uppercase tracking-wider text-text-muted flex items-center gap-2">
                          <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          Key Achievements
                        </h4>
                        <ul className="space-y-2">
                          {role.achievements.map((achievement, aIndex) => (
                            <motion.li
                              key={`${role.company}-${role.title}-achievement-${aIndex}`}
                              initial={{ opacity: 0, x: -10 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.4, delay: 0.2 + aIndex * 0.08 }}
                              className="font-body text-body-sm text-text-secondary flex items-start gap-2 relative pl-6"
                            >
                              <span className="absolute left-0 top-1 w-1.5 h-1.5 rounded-full bg-accent" />
                              {achievement}
                            </motion.li>
                          ))}
                        </ul>
                      </div>

                      {/* Technologies */}
                      <div className="pt-4 border-t border-border">
                        <h4 className="font-heading text-display-xs font-semibold text-text-primary mb-3 uppercase tracking-wider text-text-muted flex items-center gap-2">
                          <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                          </svg>
                          Technologies & Tools
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {role.technologies.map((tech, tIndex) => (
                            <motion.span
                              key={`${role.company}-${role.title}-tech-${tIndex}`}
                              initial={{ opacity: 0, scale: 0.9 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.3, delay: 0.4 + tIndex * 0.05 }}
                              className="px-3 py-1 rounded-full bg-primary-secondary border border-border text-text-secondary font-body text-sm hover:border-accent hover:text-accent transition-colors duration-fast"
                            >
                              {tech}
                            </motion.span>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Date Label (Mobile) */}
                <div className="lg:hidden mt-4">
                  <div className="flex items-center gap-2 text-text-muted font-body text-body-sm">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <time>{formatDate(role.startDate)} - {role.current ? 'Present' : (role.endDate ? formatDate(role.endDate) : 'Present')}</time>
                    <span>({role.duration})</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Summary Stats */}
        <motion.div
          className="mt-16 lg:mt-24 grid grid-cols-2 md:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
        >
          {experienceContent.stats.map((stat, index) => (
            <Card key={`stat-${index}`} variant="outlined" padding="none" className="text-center group flex flex-col">
              <CardContent className="flex flex-col justify-center items-center h-full min-h-[10rem] p-6">
                <div className={cn(
                  "font-heading font-bold text-accent mb-2 transition-transform duration-normal leading-tight",
                  index === 2 ? "text-lg sm:text-xl" : "text-display-md"
                )}>
                  {stat.value}
                </div>
                <div className="font-body text-body-sm text-text-secondary">
                  {stat.label}
                </div>
              </CardContent>
            </Card>
          ))}
        </motion.div>
      </div>
    </section>
  );
}