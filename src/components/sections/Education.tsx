'use client';

import { motion } from 'framer-motion';
import { educationContent } from '@/data/portfolio';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { cn } from '@/lib/utils';

export function Education() {
  return (
    <section
      id="education"
      className="relative py-20 lg:py-32"
      aria-labelledby="education-heading"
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
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            Education & Languages
          </span>
          <h2 id="education-heading" className="font-heading text-display-xl font-bold text-text-primary mb-6">
            Continuous <span className="text-accent">Learning & Growth</span>
          </h2>
          <p className="font-body text-body-lg text-text-secondary leading-relaxed">
            {educationContent.intro}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Formal Education */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <h3 className="font-heading text-display-lg font-semibold text-text-primary mb-8 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
                <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              Formal Education
            </h3>

            <div className="space-y-6">
              {educationContent.education.map((edu, index) => (
                <motion.div
                  key={`${edu.institution}-${edu.degree}-${edu.startDate}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
                >
                  <Card variant="default" padding="lg" hover className="group relative overflow-hidden">
                    {/* Accent Left Border */}
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-accent to-amber-500" />

                    <CardContent className="pl-6">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="flex-1 min-w-0">
                          <CardTitle className="text-base group-hover:text-accent transition-colors duration-fast">
                            {edu.degree}
                          </CardTitle>
                          <p className="font-body text-body-lg text-text-secondary mt-1">
                            {edu.field}
                          </p>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <time className="font-body text-body-sm text-accent font-medium block">
                            {edu.startDate} - {edu.endDate}
                          </time>
                          <span className="font-body text-caption text-text-muted">
                            {edu.duration}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-text-secondary font-body text-body-sm mb-4">
                        <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span>{edu.institution}</span>
                        {edu.location && (
                          <>
                            <span className="text-border">·</span>
                            <span>{edu.location}</span>
                          </>
                        )}
                      </div>

                      {edu.honors && edu.honors.length > 0 && (
                        <div className="pt-4 border-t border-border">
                          <h4 className="font-heading text-display-xs font-semibold text-text-primary mb-3 uppercase tracking-wider text-text-muted flex items-center gap-2">
                            <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Honors & Achievements
                          </h4>
                          <ul className="space-y-2">
                            {edu.honors.map((honor, hIndex) => (
                              <motion.li
                                key={`${edu.institution}-honor-${hIndex}`}
                                initial={{ opacity: 0, x: -10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.3, delay: 0.2 + hIndex * 0.08 }}
                                className="font-body text-body-sm text-text-secondary flex items-center gap-2 p-2 bg-primary-secondary/50 rounded-lg"
                              >
                                <svg className="w-4 h-4 text-accent flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                </svg>
                                {honor}
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {edu.relevantCoursework && edu.relevantCoursework.length > 0 && (
                        <div className="pt-4 border-t border-border">
                          <h4 className="font-heading text-display-xs font-semibold text-text-primary mb-3 uppercase tracking-wider text-text-muted">
                            Relevant Coursework
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {edu.relevantCoursework.map((course, cIndex) => (
                              <motion.span
                                key={`${edu.institution}-course-${cIndex}`}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.3, delay: 0.3 + cIndex * 0.05 }}
                                className="px-3 py-1 rounded-full bg-primary-secondary border border-border text-text-secondary font-body text-sm hover:border-accent hover:text-accent transition-colors duration-fast"
                              >
                                {course}
                              </motion.span>
                            ))}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Languages & Ongoing Learning */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            {/* Languages */}
            <h3 className="font-heading text-display-lg font-semibold text-text-primary mb-8 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
                <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </div>
              Languages
            </h3>

            <div className="space-y-4 mb-12">
              {educationContent.languages.map((lang, index) => (
                <motion.div
                  key={lang.language}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
                >
                  <Card variant="default" padding="md" hover className="group">
                    <CardContent className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
                          <span className="font-heading text-display-sm font-bold text-accent">
                            {lang.flag}
                          </span>
                        </div>
                        <div>
                          <h4 className="font-heading text-display-sm font-semibold text-text-primary group-hover:text-accent transition-colors duration-fast">
                            {lang.language}
                          </h4>
                          <p className="font-body text-body-sm text-text-secondary">
                            {lang.proficiency}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="w-32 h-2 bg-primary-secondary rounded-full overflow-hidden">
                          <motion.div
                            className="h-full rounded-full bg-accent transition-all duration-slow ease-out-expo"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${lang.level}%` }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: 1.2, delay: 0.3 + index * 0.1, ease: 'easeOut' }}
                          />
                        </div>
                        <span className="font-body text-caption text-text-muted mt-1 block">
                          {lang.level}%
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Ongoing Learning */}
            <h3 className="font-heading text-display-lg font-semibold text-text-primary mb-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
                <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              Currently Learning
            </h3>

            <div className="flex flex-wrap gap-3">
              {educationContent.currentlyLearning.map((topic, index) => (
                <motion.span
                  key={`learning-${index}`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05, ease: 'easeOut' }}
                  className="px-4 py-2 rounded-full bg-primary-card border border-border text-text-secondary font-body text-sm hover:border-accent hover:text-accent transition-colors duration-fast"
                >
                  {topic}
                </motion.span>
              ))}
            </div>

            {/* Learning Philosophy */}
            <Card variant="elevated" padding="lg" className="mt-10">
              <CardContent>
                <h4 className="font-heading text-display-sm font-semibold text-text-primary mb-4 flex items-center gap-2">
                  <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  Learning Philosophy
                </h4>
                <p className="font-body text-body-base text-text-secondary leading-relaxed">
                  {educationContent.learningPhilosophy}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}