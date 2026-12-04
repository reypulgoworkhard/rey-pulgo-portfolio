'use client';

import { motion } from 'framer-motion';
import { skillsContent } from '@/data/portfolio';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { cn } from '@/lib/utils';

export function Skills() {
  return (
    <section
      id="skills"
      className="relative py-20 lg:py-32"
      aria-labelledby="skills-heading"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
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
            <svg className="w-4 h-4 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
            Skills & Technology
          </span>
          <h2 id="skills-heading" className="font-heading text-display-xl font-bold text-text-primary mb-6">
            Tools & Technologies I <span className="text-accent">Work With Daily</span>
          </h2>
          <p className="font-body text-body-lg text-text-secondary leading-relaxed">
            {skillsContent.intro}
          </p>
        </motion.div>

        {/* Skills Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16 lg:mb-20">
          {skillsContent.categories.map((category, catIndex) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: catIndex * 0.1, ease: 'easeOut' }}
            >
              <Card variant="default" padding="lg" hover className="h-full group relative overflow-hidden">
                {/* Accent Top Border */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-normal" />

                <CardHeader className="mb-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className={cn(
                      'w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-normal',
                      'group-hover:scale-110 group-hover:shadow-[0_0_40px_rgba(245,93,10,0.4)]',
                      category.iconBg
                    )}>
                      <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={category.icon} />
                      </svg>
                    </div>
                    <div>
                      <CardTitle className="text-display-md group-hover:text-accent transition-colors duration-fast">
                        {category.name}
                      </CardTitle>
                      <p className="font-body text-body-sm text-text-muted mt-1">
                        {category.skills.length} technologies
                      </p>
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="space-y-5">
                    {category.skills.map((skill, sIndex) => (
                      <motion.div
                        key={`${category.name}-${skill.name}`}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.2 + sIndex * 0.05, ease: 'easeOut' }}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            {skill.icon && (
                              <span className="w-6 h-6 flex-shrink-0 flex items-center justify-center" style={{ color: skill.color }}>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                                  {skill.icon}
                                </svg>
                              </span>
                            )}
                            <span className="font-body text-body-base font-medium text-text-primary">
                              {skill.name}
                            </span>
                          </div>
                          <span className="font-body text-caption text-text-muted">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-2 bg-primary-secondary rounded-full overflow-hidden">
                          <motion.div
                            className="h-full rounded-full transition-all duration-slow ease-out-expo"
                            style={{
                              backgroundColor: skill.color,
                              width: '0%'
                            }}
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: 1.2, delay: 0.4 + sIndex * 0.05, ease: 'easeOut' }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Proficiency Legend */}
        <motion.div
          className="bg-primary-card border border-border rounded-2xl p-6 lg:p-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
        >
          <h3 className="font-heading text-display-sm font-semibold text-text-primary mb-6 text-center">
            Proficiency Levels
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {skillsContent.proficiencyLevels.map((level, index) => (
              <motion.div
                key={`proficiency-${index}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.08, ease: 'easeOut' }}
                className="text-center p-4 rounded-xl bg-primary-secondary/50"
              >
                <div className="w-20 h-20 mx-auto mb-3 rounded-full border-4 border-dashed border-border relative flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-primary-card flex items-center justify-center">
                    <div className={cn(
                      'w-full h-full rounded-full flex items-center justify-center',
                      level.color
                    )}>
                      <span className="font-heading text-display-xs font-bold text-primary flex items-center justify-center w-full h-full">
                        {level.percent}%
                      </span>
                    </div>
                  </div>
                </div>
                <div className="font-heading text-display-sm font-semibold text-text-primary">
                  {level.label}
                </div>
                <div className="font-body text-body-sm text-text-secondary mt-1">
                  {level.description}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certifications */}
        {skillsContent.certifications.length > 0 && (
          <motion.div
            className="mt-16 lg:mt-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.7, ease: 'easeOut' }}
          >
            <h3 className="font-heading text-display-lg font-bold text-text-primary mb-8 text-center">
              Certifications & Credentials
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {skillsContent.certifications.map((cert, index) => (
                <motion.div
                  key={`cert-${cert.name}-${index}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
                >
                  <Card variant="outlined" padding="md" hover className="h-full">
                    <CardContent className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0">
                        <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-heading text-display-sm font-semibold text-text-primary mb-1">
                          {cert.name}
                        </h4>
                        <p className="font-body text-body-sm text-text-secondary mb-2">
                          {cert.issuer}
                        </p>
                        <div className="flex items-center gap-2 text-text-muted font-body text-capitalize">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <time>{cert.year}</time>
                          {cert.credentialId && (
                            <>
                              <span>·</span>
                              <span className="font-mono text-xs">{cert.credentialId}</span>
                            </>
                          )}
                        </div>
                        {cert.url && (
                          <a
                            href={cert.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 inline-flex items-center gap-1 text-accent hover:underline font-body text-sm"
                          >
                            Verify <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                          </a>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}