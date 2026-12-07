'use client';

import { motion } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ServiceWorkerRegister } from '@/components/layout/ServiceWorkerRegister';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { slaContent, personalInfo } from '@/data/portfolio';

export default function SlaPage() {
  return (
    <>
      <Navbar />
      <ServiceWorkerRegister />
      <main id="main-content" className="pt-16 sm:pt-20">
        {/* Page Header */}
        <section className="relative py-16 lg:py-24 overflow-hidden">
          <div className="absolute inset-0" aria-hidden="true">
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
          </div>
          <motion.div
            className="relative section-container text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-card border border-border text-accent text-caption font-medium uppercase tracking-wider mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
              {slaContent.currentStatus.status}
            </span>
            <h1 className="font-heading text-display-xl font-bold text-text-primary mb-6">
              Communication <span className="text-accent">Service Level</span>
            </h1>
            <p className="font-body text-body-lg text-text-secondary leading-relaxed">
              {slaContent.intro}
            </p>
            <p className="font-body text-caption text-text-muted mt-4">
              As of {slaContent.currentStatus.asOf}
            </p>
          </motion.div>
        </section>

        {/* Commitments */}
        <section className="relative pb-20 lg:pb-32">
          <div className="section-container">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16 lg:mb-20">
              {slaContent.commitments.map((commitment, index) => (
                <motion.div
                  key={commitment.metric}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
                >
                  <Card padding="lg" className="h-full">
                    <div className="font-heading text-display-lg font-bold text-accent mb-2">
                      {commitment.target}
                    </div>
                    <h2 className="font-heading text-display-md font-semibold text-text-primary mb-3">
                      {commitment.metric}
                    </h2>
                    <p className="font-body text-body-sm text-text-secondary leading-relaxed">
                      {commitment.description}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Business Hours + Current Status */}
            <div className="grid md:grid-cols-2 gap-6 lg:gap-8 mb-16 lg:mb-20">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              >
                <Card variant="elevated" padding="lg" className="h-full">
                  <h2 className="font-heading text-display-md font-semibold text-text-primary mb-4">
                    {slaContent.hours.title}
                  </h2>
                  <dl className="space-y-3 font-body text-body-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-text-muted">Days</dt>
                      <dd className="text-text-primary">{slaContent.hours.days}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-text-muted">Hours</dt>
                      <dd className="text-text-primary">{slaContent.hours.schedule}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-text-muted">Timezone</dt>
                      <dd className="text-text-primary">{slaContent.hours.timezone}</dd>
                    </div>
                  </dl>
                  <p className="font-body text-caption text-text-muted mt-4">
                    {slaContent.hours.note}
                  </p>
                </Card>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
              >
                <Card variant="elevated" padding="lg" className="h-full border-accent/30">
                  <h2 className="font-heading text-display-md font-semibold text-text-primary mb-4">
                    {slaContent.currentStatus.title}
                  </h2>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-body text-caption font-medium mb-4">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
                    {slaContent.currentStatus.status}
                  </div>
                  <p className="font-body text-body-sm text-text-secondary leading-relaxed">
                    {slaContent.currentStatus.detail}
                  </p>
                </Card>
              </motion.div>
            </div>

            {/* Escalation */}
            <motion.div
              className="bg-primary-card border border-border rounded-2xl p-8 lg:p-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <h2 className="font-heading text-display-lg font-bold text-text-primary mb-4">
                {slaContent.escalation.title}
              </h2>
              <p className="font-body text-body-lg text-text-secondary leading-relaxed max-w-3xl mb-8">
                {slaContent.escalation.description}
              </p>
              <ol className="space-y-3 max-w-3xl">
                {slaContent.escalation.steps.map((step, index) => (
                  <li key={index} className="flex items-start gap-3 font-body text-body-sm text-text-secondary">
                    <span className="w-6 h-6 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center font-heading text-caption font-bold text-accent flex-shrink-0 mt-0.5">
                      {index + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
              <div className="mt-8">
                <a href={personalInfo.calendlyUrl} target="_blank" rel="noopener noreferrer">
                  <Button variant="primary">Book a Call</Button>
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
