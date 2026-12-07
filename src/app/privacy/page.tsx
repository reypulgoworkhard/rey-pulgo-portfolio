'use client';

import { motion } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ServiceWorkerRegister } from '@/components/layout/ServiceWorkerRegister';
import { Card } from '@/components/ui/Card';
import { privacyContent, personalInfo } from '@/data/portfolio';

export default function PrivacyPage() {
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
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" aria-hidden="true" />
              Privacy Policy
            </span>
            <h1 className="font-heading text-display-xl font-bold text-text-primary mb-6">
              Your data, <span className="text-accent">in plain words</span>
            </h1>
            <p className="font-body text-body-lg text-text-secondary leading-relaxed">
              {privacyContent.intro}
            </p>
            <p className="font-body text-caption text-text-muted mt-4">
              Last updated {privacyContent.lastUpdated}
            </p>
          </motion.div>
        </section>

        {/* Policy Sections */}
        <section className="relative pb-20 lg:pb-32">
          <div className="section-container">
            <div className="grid md:grid-cols-2 gap-6">
              {privacyContent.sections.map((section, index) => (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.6, delay: (index % 2) * 0.1, ease: 'easeOut' }}
                >
                  <Card padding="lg" className="h-full">
                    <h2 className="font-heading text-display-md font-semibold text-text-primary mb-4">
                      {section.title}
                    </h2>
                    {section.body && (
                      <p className="font-body text-body-sm text-text-secondary leading-relaxed">
                        {section.body}
                      </p>
                    )}
                    {section.items && (
                      <ul className="space-y-2">
                        {section.items.map((item, itemIndex) => (
                          <li
                            key={itemIndex}
                            className="flex items-start gap-3 font-body text-body-sm text-text-secondary"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0 mt-2" aria-hidden="true" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </Card>
                </motion.div>
              ))}

              {/* Contact card fills the last grid slot */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
              >
                <Card variant="elevated" padding="lg" className="h-full border-accent/30">
                  <h2 className="font-heading text-display-md font-semibold text-text-primary mb-4">
                    {privacyContent.contact.title}
                  </h2>
                  <p className="font-body text-body-sm text-text-secondary leading-relaxed mb-4">
                    {privacyContent.contact.body}
                  </p>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-accent hover:underline break-all"
                  >
                    {personalInfo.email}
                  </a>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
