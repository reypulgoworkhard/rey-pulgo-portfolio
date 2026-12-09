'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projectsContent, caseStudiesContent } from '@/data/portfolio';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { MetricBadge } from '@/components/ui/MetricBadge';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

  const filteredProjects = activeFilter === 'all'
    ? projectsContent.projects
    : projectsContent.projects.filter(p => p.category === activeFilter);

  const handleProjectClick = (projectId: string) => {
    setExpandedProject(expandedProject === projectId ? null : projectId);
  };

  return (
    <section
      id="projects"
      className="relative py-20 lg:py-32"
      aria-labelledby="projects-heading"
    >
      {/* Background Elements */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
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
            <svg className="w-4 h-4 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Selected Work
          </span>
          <h2 id="projects-heading" className="font-heading text-display-xl font-bold text-text-primary mb-6">
            Projects That <span className="text-accent">Deliver Results</span>
          </h2>
          <p className="font-body text-body-lg text-text-secondary leading-relaxed">
            {projectsContent.intro}
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12 lg:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          role="tablist"
          aria-label="Project categories"
        >
          {projectsContent.categories.map((category, index) => (
            <motion.button
              key={category.id}
              role="tab"
              aria-selected={activeFilter === category.id}
              aria-controls={`panel-${category.id}`}
              id={`tab-${category.id}`}
              onClick={() => setActiveFilter(category.id)}
              className={cn(
                'px-5 py-2.5 rounded-full font-body text-body-sm font-medium transition-all duration-fast',
                'focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-primary',
                activeFilter === category.id
                  ? 'bg-accent text-primary shadow-[0_0_20px_rgba(245,93,10,0.3)]'
                  : 'bg-primary-card border border-border text-text-secondary hover:border-accent hover:text-accent'
              )}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {category.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            role="tabpanel"
            id={`panel-${activeFilter}`}
            aria-labelledby={`tab-${activeFilter}`}
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
              >
                <Card
                  variant="default"
                  padding="none"
                  hover
                  className={cn(
                    'h-full group relative overflow-hidden cursor-pointer transition-all duration-normal',
                    expandedProject === project.id && 'ring-2 ring-accent/50 shadow-[0_0_40px_rgba(245,93,10,0.15)] z-10'
                  )}
                  onClick={() => handleProjectClick(project.id)}
                >
                  {/* Project Image/Thumbnail */}
                  <div className="relative aspect-video overflow-hidden bg-primary-secondary">
                    {project.image ? (
                      <motion.img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-slow group-hover:scale-105"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-card to-primary-secondary">
                        <svg className="w-16 h-16 text-border" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                    )}

                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-primary/90 backdrop-blur-sm border border-border text-text-secondary font-body text-capitalize text-capitalize">
                        {project.category}
                      </span>
                    </div>

                    {/* Featured Badge */}
                    {project.featured && (
                      <div className="absolute top-4 right-4">
                        <span className="px-3 py-1 rounded-full bg-accent/20 border border-accent/30 text-accent font-body text-capitalize text-capitalize backdrop-blur-sm">
                          Featured
                        </span>
                      </div>
                    )}

                    {/* Expand Indicator */}
                    <motion.div
                      className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-primary/90 backdrop-blur-sm border border-border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-fast"
                      animate={{ scale: expandedProject === project.id ? 1.1 : 1 }}
                      transition={{ duration: 0.2 }}
                    >
                      <svg className="w-5 h-5 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </motion.div>
                  </div>

                  <CardContent className="p-6 space-y-4">
                    <CardHeader className="pb-0">
                      <CardTitle className="text-display-md group-hover:text-accent transition-colors duration-fast pr-4 mb-2">
                        {project.title}
                      </CardTitle>
                      <CardDescription className="text-body-base">
                        {project.description}
                      </CardDescription>
                    </CardHeader>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.slice(0, 6).map((tech, tIndex) => (
                        <motion.span
                          key={`${project.id}-tech-${tIndex}`}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: 0.2 + tIndex * 0.05 }}
                          className="px-2.5 py-1 rounded-full bg-primary-secondary border border-border text-text-secondary font-body text-sm hover:border-accent hover:text-accent transition-colors duration-fast"
                        >
                          {tech}
                        </motion.span>
                      ))}
                      {project.technologies.length > 6 && (
                        <span className="px-2.5 py-1 rounded-full bg-primary-secondary border border-border text-text-muted font-body text-sm">
                          +{project.technologies.length - 6}
                        </span>
                      )}
                    </div>

                    {/* Key Metrics Badges */}
                    {project.results && project.results.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.3, ease: 'easeOut' }}
                        className="flex flex-wrap gap-2"
                      >
                        {project.results.slice(0, 2).map((result, rIndex) => (
                          <MetricBadge
                            key={`${project.id}-metric-${rIndex}`}
                            metric={result}
                            accent={rIndex === 0}
                          />
                        ))}
                        {project.results.length > 2 && (
                          <MetricBadge
                            metric={`+${project.results.length - 2} more`}
                            accent={false}
                          />
                        )}
                      </motion.div>
                    )}

                    {/* Expandable Content */}
                    <AnimatePresence>
                      {expandedProject === project.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3, ease: 'easeOut' }}
                          className="overflow-hidden pt-4 border-t border-border space-y-4"
                        >
                          {/* Key Results */}
                          {project.results && project.results.length > 0 && (
                            <div>
                              <h4 className="font-heading text-display-xs font-semibold text-text-primary mb-3 uppercase tracking-wider text-text-muted flex items-center gap-2">
                                <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                </svg>
                                Key Results
                              </h4>
                              <ul className="space-y-2">
                                {project.results.map((result, rIndex) => (
                                  <motion.li
                                    key={`${project.id}-result-${rIndex}`}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.3, delay: 0.2 + rIndex * 0.05 }}
                                    className="font-body text-body-sm text-text-secondary flex items-start gap-2 p-2 bg-primary-secondary/50 rounded-lg"
                                  >
                                    <svg className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    {result}
                                  </motion.li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {/* Links */}
                          {(project.link && project.link !== '#' || caseStudiesContent.caseStudies.some(cs => cs.slug === project.id)) && (
                            <div className="flex flex-wrap gap-3 pt-2">
                              {project.link && project.link !== '#' && (
                                <Link
                                  href={project.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="btn-secondary text-sm"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                  </svg>
                                  View Project
                                </Link>
                              )}
                              {/* Case Study Link */}
                              {caseStudiesContent.caseStudies.some(cs => cs.slug === project.id) && (
                                <Link
                                  href={`/case-studies/${project.id}`}
                                  className="btn-outline text-sm"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                  </svg>
                                  Case Study
                                </Link>
                              )}
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* View All CTA */}
        {activeFilter !== 'all' && (
          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <button
              onClick={() => setActiveFilter('all')}
              className="btn-ghost text-body-base"
            >
              View All Projects
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}