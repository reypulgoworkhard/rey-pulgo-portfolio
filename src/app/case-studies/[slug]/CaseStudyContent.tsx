'use client';

import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ServiceWorkerRegister } from '@/components/layout/ServiceWorkerRegister';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { projectsContent } from '@/data/portfolio';

export default function CaseStudyContent() {
  const params = useParams<{ slug: string }>();
  const project = projectsContent.projects.find((p) => p.id === params?.slug);

  if (!project) {
    return (
      <>
        <Navbar />
        <ServiceWorkerRegister />
        <main id="main-content" className="pt-16 sm:pt-20 flex items-center justify-center py-32">
          <div className="text-center section-container max-w-xl">
            <h1 className="font-heading text-display-xl font-bold text-text-primary mb-4">Case study not found</h1>
            <p className="font-body text-body-lg text-text-secondary mb-8">
              The case study you&apos;re looking for doesn&apos;t exist.
            </p>
            <a href="/">
              <Button variant="primary">Back to Home</Button>
            </a>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <ServiceWorkerRegister />
      <main id="main-content" className="pt-16 sm:pt-20">
        {/* Header */}
        <section className="relative py-16 lg:py-24 overflow-hidden">
          <div className="absolute inset-0" aria-hidden="true">
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
          </div>
          <motion.div
            className="relative section-container max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-card border border-border text-accent text-caption font-medium uppercase tracking-wider mb-6">
              Case Study
            </span>
            <h1 className="font-heading text-display-xl font-bold text-text-primary mb-6">
              {project.title}
            </h1>
            <p className="font-body text-body-lg text-text-secondary leading-relaxed">
              {project.description}
            </p>
          </motion.div>
        </section>

        {/* Image */}
        <section className="pb-16">
          <div className="section-container max-w-4xl">
            <motion.div
              className="rounded-2xl overflow-hidden border border-border bg-primary-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <img
                src={project.image}
                alt={`${project.title} case study`}
                width={1200}
                height={675}
                className="w-full aspect-video object-cover"
              />
            </motion.div>
          </div>
        </section>

        {/* Quick Metrics + Approach */}
        <section className="pb-20 lg:pb-32">
          <div className="section-container max-w-4xl">
            <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              >
                <Card variant="elevated" padding="lg" className="h-full">
                  <h2 className="font-heading text-display-md font-semibold text-text-primary mb-6">
                    Quick Metrics
                  </h2>
                  <ul className="space-y-3">
                    {project.results.map((result, index) => (
                      <li key={index} className="flex items-start gap-3 font-body text-body-sm text-text-secondary">
                        <svg className="w-4 h-4 text-accent flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {result}
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
              >
                <Card variant="elevated" padding="lg" className="h-full">
                  <h2 className="font-heading text-display-md font-semibold text-text-primary mb-6">
                    Approach
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 rounded-full bg-primary-secondary border border-border font-body text-caption text-text-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <p className="font-body text-body-sm text-text-secondary leading-relaxed mt-6">
                    Built with the tools above under a systematic approach: define the workflow, automate the
                    repetitive parts, and document SOPs so the system keeps running without day-to-day babysitting.
                  </p>
                </Card>
              </motion.div>
            </div>

            {/* CTA */}
            <motion.div
              className="mt-12 text-center bg-primary-card border border-border rounded-2xl p-8 lg:p-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <h2 className="font-heading text-display-lg font-bold text-text-primary mb-4">
                Want results like these?
              </h2>
              <p className="font-body text-body-lg text-text-secondary mb-8 max-w-xl mx-auto">
                Let&apos;s talk about how the same systematic approach can work for your business.
              </p>
              <a href="/#contact">
                <Button variant="primary" size="lg">Start a Conversation</Button>
              </a>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
