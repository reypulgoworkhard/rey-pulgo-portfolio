'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ServiceWorkerRegister } from '@/components/layout/ServiceWorkerRegister';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { pricingContent, personalInfo } from '@/data/portfolio';
import { cn, formatDate, isValidEmail } from '@/lib/utils';

const STATUS_STYLES: Record<string, string> = {
  Delivered: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  Approved: 'bg-accent/10 text-accent border-accent/20',
  Assessing: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  Submitted: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
  Rejected: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
};

const inputClasses =
  'w-full rounded-lg border border-border bg-primary-secondary px-4 py-3 font-body text-body-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-colors';

interface ChangeRequestForm {
  name: string;
  email: string;
  project: string;
  description: string;
}

const INITIAL_FORM: ChangeRequestForm = { name: '', email: '', project: '', description: '' };

export default function PricingPage() {
  const [activeTab, setActiveTab] = useState<'breakdown' | 'tracker'>('breakdown');
  const [form, setForm] = useState<ChangeRequestForm>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ChangeRequestForm, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [reference, setReference] = useState<string | null>(null);

  const handleChange = (field: keyof ChangeRequestForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = () => {
    const next: typeof errors = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your name (min. 2 characters).';
    if (!isValidEmail(form.email)) next.email = 'Please enter a valid email address.';
    if (form.description.trim().length < 20)
      next.description = 'Please describe the change in at least 20 characters.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    // Simulated submit — static export has no backend.
    setTimeout(() => {
      setReference(
        `CR-2026-${String(pricingContent.scopeChange.log.length + 1).padStart(3, '0')}`
      );
      setForm(INITIAL_FORM);
      setIsSubmitting(false);
    }, 1500);
  };

  const tabs = [
    { id: 'breakdown' as const, label: pricingContent.tabs.breakdown },
    { id: 'tracker' as const, label: pricingContent.tabs.tracker },
  ];

  const siteUrl = 'https://reypulgoworkhard.github.io/rey-pulgo-portfolio';
  const pricingUrl = `${siteUrl}/pricing/`;

  const jsonLdBreadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Pricing', item: pricingUrl },
    ],
  };

  const jsonLdService = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Business Operations & AI Workflow Services',
    provider: { '@type': 'Person', name: 'Renante "Rey" Pulgo Jr.', url: `${siteUrl}/` },
    areaServed: 'Worldwide',
    description: pricingContent.intro,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Project Pricing Tiers',
      itemListElement: pricingContent.tiers.map((tier) => ({
        '@type': 'Offer',
        name: tier.name,
        price: tier.price,
        priceCurrency: 'USD',
        description: tier.description,
      })),
    },
  };

  const jsonLdFaq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: pricingContent.faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdService) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />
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
              Transparent Pricing
            </span>
            <h1 className="font-heading text-display-xl font-bold text-text-primary mb-6">
              Pricing That <span className="text-accent">Respects Your Budget</span>
            </h1>
            <p className="font-body text-body-lg text-text-secondary leading-relaxed">
              {pricingContent.intro}
            </p>
          </motion.div>
        </section>

        {/* Tabs */}
        <section className="relative pb-20 lg:pb-32">
          <div className="section-container">
            <div role="tablist" aria-label="Pricing sections" className="flex justify-center mb-12 lg:mb-16">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'px-5 sm:px-8 py-3 font-heading text-display-xs font-semibold uppercase tracking-wider rounded-full border transition-colors duration-fast',
                    activeTab === tab.id
                      ? 'bg-accent text-primary border-accent'
                      : 'bg-primary-card text-text-secondary border-border hover:text-text-primary hover:border-accent/40'
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {activeTab === 'breakdown' ? (
                <motion.div
                  key="breakdown"
                  role="tabpanel"
                  aria-label={pricingContent.tabs.breakdown}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                >
                  {/* Tier Cards */}
                  <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-16 lg:mb-20 pt-4">
                    {pricingContent.tiers.map((tier, index) => (
                      <motion.div
                        key={tier.name}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
                        className="relative"
                      >
                        {tier.featured && (
                          <span className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 px-4 py-1 rounded-full bg-accent text-primary text-caption font-semibold uppercase tracking-wider">
                            Most Popular
                          </span>
                        )}
                        <Card
                          variant={tier.featured ? 'elevated' : 'default'}
                          padding="lg"
                          hover
                          className={cn('h-full', tier.featured && 'ring-2 ring-accent/50')}
                        >
                          <h2 className="font-heading text-display-md font-semibold text-text-primary">
                            {tier.name}
                          </h2>
                          <div className="mt-4 font-heading text-display-xl font-bold text-accent">
                            {tier.price}
                          </div>
                          <p className="font-body text-caption text-text-muted mt-1 mb-4">
                            {tier.priceNote}
                          </p>
                          <p className="font-body text-body-sm text-text-secondary mb-6 leading-relaxed">
                            {tier.description}
                          </p>
                          <ul className="space-y-3 mb-8">
                            {tier.features.map((feature, fIndex) => (
                              <li
                                key={`${tier.name}-feature-${fIndex}`}
                                className="flex items-start gap-2 font-body text-body-sm text-text-secondary"
                              >
                                <svg
                                  className="w-4 h-4 text-accent flex-shrink-0 mt-0.5"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                  aria-hidden="true"
                                >
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                {feature}
                              </li>
                            ))}
                          </ul>
                          <Link
                            href={tier.name === 'Enterprise' ? personalInfo.calendlyUrl : '/#contact'}
                            target={tier.name === 'Enterprise' ? '_blank' : undefined}
                            rel={tier.name === 'Enterprise' ? 'noopener noreferrer' : undefined}
                            className="block"
                          >
                            <Button variant={tier.featured ? 'primary' : 'secondary'} fullWidth>
                              {tier.ctaLabel}
                            </Button>
                          </Link>
                        </Card>
                      </motion.div>
                    ))}
                  </div>

                  {/* Line-Item Rate Card */}
                  <div className="mb-16 lg:mb-20">
                    <h2 className="font-heading text-display-lg font-bold text-text-primary mb-3">
                      Itemised Rate Card
                    </h2>
                    <p className="font-body text-body-base text-text-secondary mb-8 max-w-2xl">
                      Every estimate breaks into these line items — add, remove, or rescope before you
                      approve.
                    </p>
                    <div className="overflow-x-auto rounded-xl border border-border bg-primary-card">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="border-b border-border">
                            <th scope="col" className="px-6 py-4 font-heading text-display-xs font-semibold uppercase tracking-wider text-text-muted">
                              Service
                            </th>
                            <th scope="col" className="px-6 py-4 font-heading text-display-xs font-semibold uppercase tracking-wider text-text-muted">
                              Typical Range
                            </th>
                            <th scope="col" className="px-6 py-4 font-heading text-display-xs font-semibold uppercase tracking-wider text-text-muted">
                              Billing
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {pricingContent.lineItems.map((item) => (
                            <tr
                              key={item.service}
                              className="border-b border-border/50 last:border-b-0 hover:bg-primary-secondary/50 transition-colors"
                            >
                              <td className="px-6 py-4 font-body text-body-sm font-medium text-text-primary">
                                {item.service}
                              </td>
                              <td className="px-6 py-4 font-body text-body-sm text-accent whitespace-nowrap">
                                {item.range}
                              </td>
                              <td className="px-6 py-4 font-body text-body-sm text-text-secondary whitespace-nowrap">
                                {item.billing}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Principles */}
                  <div className="mb-16 lg:mb-20">
                    <h2 className="font-heading text-display-lg font-bold text-text-primary mb-8">
                      How I Price
                    </h2>
                    <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
                      {pricingContent.principles.map((principle, index) => (
                        <motion.div
                          key={principle.title}
                          initial={{ opacity: 0, y: 30 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, margin: '-100px' }}
                          transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
                        >
                          <Card padding="lg" className="h-full">
                            <h3 className="font-heading text-display-md font-semibold text-text-primary mb-3">
                              {principle.title}
                            </h3>
                            <p className="font-body text-body-sm text-text-secondary leading-relaxed">
                              {principle.description}
                            </p>
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* FAQ */}
                  <div>
                    <h2 className="font-heading text-display-lg font-bold text-text-primary mb-8">
                      Pricing FAQ
                    </h2>
                    <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
                      {pricingContent.faq.map((item) => (
                        <div
                          key={item.question}
                          className="rounded-xl border border-border bg-primary-card p-6"
                        >
                          <h3 className="font-heading text-display-sm font-semibold text-text-primary mb-3">
                            {item.question}
                          </h3>
                          <p className="font-body text-body-sm text-text-secondary leading-relaxed">
                            {item.answer}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="tracker"
                  role="tabpanel"
                  aria-label={pricingContent.tabs.tracker}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                >
                  <p className="font-body text-body-lg text-text-secondary leading-relaxed max-w-3xl mx-auto text-center mb-12 lg:mb-16">
                    {pricingContent.scopeChange.intro}
                  </p>

                  {/* Process Steps */}
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 lg:mb-20">
                    {pricingContent.scopeChange.process.map((step, index) => (
                      <motion.div
                        key={step.step}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
                        className="relative rounded-xl border border-border bg-primary-card p-6"
                      >
                        <div className="w-10 h-10 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center font-heading text-display-sm font-bold text-accent mb-4">
                          {step.step}
                        </div>
                        <h3 className="font-heading text-display-sm font-semibold text-text-primary mb-2">
                          {step.title}
                        </h3>
                        <p className="font-body text-body-sm text-text-secondary leading-relaxed">
                          {step.description}
                        </p>
                      </motion.div>
                    ))}
                  </div>

                  {/* Change Log */}
                  <div className="mb-16 lg:mb-20">
                    <h2 className="font-heading text-display-lg font-bold text-text-primary mb-3">
                      Change Log
                    </h2>
                    <p className="font-body text-body-base text-text-secondary mb-8 max-w-2xl">
                      A sample of how requests move through the tracker — nothing proceeds without
                      approval.
                    </p>
                    <div className="overflow-x-auto rounded-xl border border-border bg-primary-card">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="border-b border-border">
                            <th scope="col" className="px-6 py-4 font-heading text-display-xs font-semibold uppercase tracking-wider text-text-muted">
                              Ref
                            </th>
                            <th scope="col" className="px-6 py-4 font-heading text-display-xs font-semibold uppercase tracking-wider text-text-muted">
                              Date
                            </th>
                            <th scope="col" className="px-6 py-4 font-heading text-display-xs font-semibold uppercase tracking-wider text-text-muted">
                              Change
                            </th>
                            <th scope="col" className="px-6 py-4 font-heading text-display-xs font-semibold uppercase tracking-wider text-text-muted">
                              Impact
                            </th>
                            <th scope="col" className="px-6 py-4 font-heading text-display-xs font-semibold uppercase tracking-wider text-text-muted">
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {pricingContent.scopeChange.log.map((entry) => (
                            <tr
                              key={entry.id}
                              className="border-b border-border/50 last:border-b-0 hover:bg-primary-secondary/50 transition-colors"
                            >
                              <td className="px-6 py-4 font-body text-body-sm font-medium text-text-primary whitespace-nowrap">
                                {entry.id}
                              </td>
                              <td className="px-6 py-4 font-body text-body-sm text-text-secondary whitespace-nowrap">
                                {formatDate(entry.date)}
                              </td>
                              <td className="px-6 py-4 font-body text-body-sm text-text-secondary">
                                {entry.change}
                              </td>
                              <td className="px-6 py-4 font-body text-body-sm text-text-secondary whitespace-nowrap">
                                {entry.impact}
                              </td>
                              <td className="px-6 py-4">
                                <span
                                  className={cn(
                                    'inline-block px-3 py-1 rounded-full border font-body text-caption font-medium whitespace-nowrap',
                                    STATUS_STYLES[entry.status]
                                  )}
                                >
                                  {entry.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Change-Request Form */}
                  <div className="max-w-2xl mx-auto">
                    <h2 className="font-heading text-display-lg font-bold text-text-primary mb-3 text-center">
                      Submit a Change Request
                    </h2>
                    <p className="font-body text-body-base text-text-secondary mb-8 text-center">
                      Describe what changed — you get a reference number and an assessment within 2
                      business days.
                    </p>

                    <AnimatePresence mode="wait">
                      {reference ? (
                        <motion.div
                          key="success"
                          role="alert"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          transition={{ duration: 0.3, ease: 'easeOut' }}
                          className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-8 text-center"
                        >
                          <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-4">
                            <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <h3 className="font-heading text-display-md font-semibold text-text-primary mb-2">
                            Request received
                          </h3>
                          <p className="font-body text-body-sm text-text-secondary mb-2">
                            Your reference number is{' '}
                            <span className="font-semibold text-accent">{reference}</span>. Keep it for
                            follow-ups.
                          </p>
                          <p className="font-body text-caption text-text-muted mb-6">
                            (Demo form — submissions are simulated in this static build.)
                          </p>
                          <Button variant="secondary" onClick={() => setReference(null)}>
                            Submit Another Request
                          </Button>
                        </motion.div>
                      ) : (
                        <motion.form
                          key="form"
                          onSubmit={handleSubmit}
                          noValidate
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          transition={{ duration: 0.3, ease: 'easeOut' }}
                          className="rounded-xl border border-border bg-primary-card p-6 sm:p-8"
                        >
                          <div className="grid sm:grid-cols-2 gap-4 mb-4">
                            <div>
                              <label htmlFor="cr-name" className="block font-body text-body-sm font-medium text-text-primary mb-2">
                                Name <span className="text-accent">*</span>
                              </label>
                              <input
                                id="cr-name"
                                type="text"
                                value={form.name}
                                onChange={(e) => handleChange('name', e.target.value)}
                                placeholder="Your name"
                                className={cn(inputClasses, errors.name && 'border-rose-500')}
                                aria-invalid={Boolean(errors.name)}
                              />
                              {errors.name && (
                                <p className="mt-1 font-body text-caption text-rose-400">{errors.name}</p>
                              )}
                            </div>
                            <div>
                              <label htmlFor="cr-email" className="block font-body text-body-sm font-medium text-text-primary mb-2">
                                Email <span className="text-accent">*</span>
                              </label>
                              <input
                                id="cr-email"
                                type="email"
                                value={form.email}
                                onChange={(e) => handleChange('email', e.target.value)}
                                placeholder="you@company.com"
                                className={cn(inputClasses, errors.email && 'border-rose-500')}
                                aria-invalid={Boolean(errors.email)}
                              />
                              {errors.email && (
                                <p className="mt-1 font-body text-caption text-rose-400">{errors.email}</p>
                              )}
                            </div>
                          </div>
                          <div className="mb-4">
                            <label htmlFor="cr-project" className="block font-body text-body-sm font-medium text-text-primary mb-2">
                              Project or Reference <span className="text-text-muted">(optional)</span>
                            </label>
                            <input
                              id="cr-project"
                              type="text"
                              value={form.project}
                              onChange={(e) => handleChange('project', e.target.value)}
                              placeholder="e.g. CRM migration, CR-2026-003"
                              className={inputClasses}
                            />
                          </div>
                          <div className="mb-6">
                            <label htmlFor="cr-description" className="block font-body text-body-sm font-medium text-text-primary mb-2">
                              What should change? <span className="text-accent">*</span>
                            </label>
                            <textarea
                              id="cr-description"
                              rows={4}
                              value={form.description}
                              onChange={(e) => handleChange('description', e.target.value)}
                              placeholder="Describe the change, why it is needed, and any deadline."
                              className={cn(inputClasses, 'resize-y', errors.description && 'border-rose-500')}
                              aria-invalid={Boolean(errors.description)}
                            />
                            {errors.description && (
                              <p className="mt-1 font-body text-caption text-rose-400">{errors.description}</p>
                            )}
                          </div>
                          <Button type="submit" isLoading={isSubmitting} fullWidth>
                            {isSubmitting ? 'Submitting…' : 'Submit Change Request'}
                          </Button>
                          <p className="mt-4 font-body text-caption text-text-muted text-center">
                            By submitting this form, you agree to our{' '}
                            <Link href="/privacy/" className="text-accent hover:underline">Privacy Policy</Link>
                            {' '}and consent to being contacted regarding your request.
                          </p>
                        </motion.form>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
