'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { pricingContent } from '@/data/portfolio';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { useState } from 'react';

export default function PricingPage() {
  const [activeTab, setActiveTab] = useState<'pricing' | 'scope'>('pricing');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    changeDescription: '',
    priority: 'medium',
  });
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');

    // Simulate form submission (no backend for v1)
    await new Promise(resolve => setTimeout(resolve, 1000));

    // In production, this would submit to a form endpoint
    console.log('Change request submitted:', formData);
    setFormStatus('success');
    setFormData({ name: '', email: '', projectType: '', changeDescription: '', priority: 'medium' });

    setTimeout(() => setFormStatus('idle'), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen pt-16">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32" aria-labelledby="pricing-hero-heading">
          <div className="absolute inset-0" aria-hidden="true">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/3 rounded-full blur-3xl" />
          </div>
          <div className="relative section-container">
            <motion.div
              className="text-center max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-card border border-border text-accent text-caption font-medium uppercase tracking-wider mb-6">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                Transparency First
              </span>
              <h1 id="pricing-hero-heading" className="font-heading text-display-xl lg:text-display-2xl font-bold text-text-primary mb-6">
                Transparent Pricing & <span className="text-accent">Scope-Change Tracker</span>
              </h1>
              <p className="font-body text-body-lg text-text-secondary leading-relaxed max-w-2xl mx-auto">
                {pricingContent.heroDescription}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Tab Navigation */}
        <section className="py-8 border-y border-border" aria-label="Pricing and scope tracking sections">
          <div className="section-container">
            <div className="flex flex-wrap justify-center gap-4" role="tablist">
              <button
                role="tab"
                aria-selected={activeTab === 'pricing'}
                aria-controls="pricing-panel"
                id="tab-pricing"
                onClick={() => setActiveTab('pricing')}
                className={cn(
                  'px-6 py-3 rounded-full font-body text-body-base font-medium transition-all duration-fast',
                  'focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-primary',
                  activeTab === 'pricing'
                    ? 'bg-accent text-primary shadow-[0_0_20px_rgba(245,93,10,0.3)]'
                    : 'bg-primary-card border border-border text-text-secondary hover:border-accent hover:text-accent'
                )}
              >
                Pricing Breakdown
              </button>
              <button
                role="tab"
                aria-selected={activeTab === 'scope'}
                aria-controls="scope-panel"
                id="tab-scope"
                onClick={() => setActiveTab('scope')}
                className={cn(
                  'px-6 py-3 rounded-full font-body text-body-base font-medium transition-all duration-fast',
                  'focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-primary',
                  activeTab === 'scope'
                    ? 'bg-accent text-primary shadow-[0_0_20px_rgba(245,93,10,0.3)]'
                    : 'bg-primary-card border border-border text-text-secondary hover:border-accent hover:text-accent'
                )}
              >
                Scope-Change Tracker
              </button>
            </div>
          </div>
        </section>

        {/* Pricing Panel */}
        <AnimatePresence mode="wait">
          {activeTab === 'pricing' && (
            <motion.section
              key="pricing"
              id="pricing-panel"
              role="tabpanel"
              aria-labelledby="tab-pricing"
              className="py-16 lg:py-24"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              <div className="section-container">
                <motion.div
                  className="text-center max-w-3xl mx-auto mb-16"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  <h2 className="font-heading text-display-xl font-bold text-text-primary mb-6">
                    Itemised Service <span className="text-accent">Pricing</span>
                  </h2>
                  <p className="font-body text-body-lg text-text-secondary leading-relaxed">
                    {pricingContent.pricingIntro}
                  </p>
                </motion.div>

                {/* Pricing Tiers */}
                <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-16">
                  {pricingContent.tiers.map((tier, index) => (
                    <motion.div
                      key={tier.id}
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.1 + index * 0.1, ease: 'easeOut' }}
                    >
                      <Card
                        variant={tier.featured ? 'default' : 'outlined'}
                        padding="lg"
                        className={cn('h-full relative', tier.featured && 'ring-2 ring-accent/50')}
                      >
                        {tier.featured && (
                          <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent text-primary text-capitalize rounded-full font-medium">
                            Most Popular
                          </div>
                        )}
                        <CardHeader className="text-center mb-8">
                          <CardTitle className="text-display-lg">{tier.name}</CardTitle>
                          <div className="flex items-baseline justify-center gap-1 mt-2">
                            <span className="font-heading text-display-2xl font-bold text-text-primary">{tier.price}</span>
                            <span className="font-body text-body-base text-text-muted">{tier.period}</span>
                          </div>
                          <CardDescription className="mt-4 text-body-base">{tier.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <ul className="space-y-3" role="list">
                            {tier.features.map((feature, fIndex) => (
                              <motion.li
                                key={`${tier.id}-feature-${fIndex}`}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.4, delay: 0.2 + fIndex * 0.05 }}
                                className="flex items-start gap-3 font-body text-body-base text-text-secondary"
                              >
                                <svg className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                {feature}
                              </motion.li>
                            ))}
                          </ul>
                          <div className="pt-4 border-t border-border">
                            <a
                              href="/#contact"
                              className={cn('w-full inline-flex items-center justify-center', tier.featured ? 'btn-primary' : 'btn-secondary')}
                            >
                              {tier.cta}
                            </a>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>

                {/* Line-Item Breakdown */}
                <motion.div
                  className="mb-16"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  <h3 className="font-heading text-display-md font-bold text-text-primary text-center mb-10">
                    Sample Line-Item <span className="text-accent">Breakdown</span>
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[600px]" role="table">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left py-4 px-4 font-heading text-display-xs font-semibold text-text-primary uppercase tracking-wider">Service Item</th>
                          <th className="text-left py-4 px-4 font-heading text-display-xs font-semibold text-text-primary uppercase tracking-wider">Description</th>
                          <th className="text-right py-4 px-4 font-heading text-display-xs font-semibold text-text-primary uppercase tracking-wider">Estimated Range</th>
                          <th className="text-right py-4 px-4 font-heading text-display-xs font-semibold text-text-primary uppercase tracking-wider">Billing Model</th>
                        </tr>
                      </thead>
                      <tbody>
                        {pricingContent.lineItems.map((item, index) => (
                          <motion.tr
                            key={item.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.4 + index * 0.05 }}
                            className="border-b border-border/50 hover:bg-primary-secondary/50 transition-colors"
                          >
                            <td className="py-4 px-4 font-body text-body-base font-medium text-text-primary">{item.name}</td>
                            <td className="py-4 px-4 font-body text-body-base text-text-secondary">{item.description}</td>
                            <td className="py-4 px-4 text-right font-heading text-display-xs font-semibold text-accent">{item.range}</td>
                            <td className="py-4 px-4 text-right font-body text-body-sm text-text-muted">
                              <span className="px-2.5 py-1 rounded-full bg-primary-secondary border border-border text-capitalize">
                                {item.billingModel}
                              </span>
                            </td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="font-body text-body-sm text-text-muted text-center mt-6">
                    * All ranges are estimates. Final pricing depends on project scope, complexity, and timeline. Custom quotes provided after discovery call.
                  </p>
                </motion.div>

                {/* Pricing Principles */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                >
                  <h3 className="font-heading text-display-md font-bold text-text-primary text-center mb-10">
                    Our Pricing <span className="text-accent">Principles</span>
                  </h3>
                  <div className="grid md:grid-cols-3 gap-6">
                    {pricingContent.principles.map((principle, index) => (
                      <motion.div
                        key={principle.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                      >
                        <Card variant="outlined" padding="lg" className="h-full text-center">
                          <CardHeader>
                            <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4', principle.iconBg)}>
                              <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={principle.icon} />
                              </svg>
                            </div>
                            <CardTitle className="text-display-sm">{principle.title}</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <CardDescription className="text-body-base">{principle.description}</CardDescription>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.section>
          )}

          {/* Scope-Change Tracker Panel */}
          {activeTab === 'scope' && (
            <motion.section
              key="scope"
              id="scope-panel"
              role="tabpanel"
              aria-labelledby="tab-scope"
              className="py-16 lg:py-24"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              <div className="section-container">
                <motion.div
                  className="max-w-3xl mx-auto"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  <div className="text-center mb-12">
                    <h2 className="font-heading text-display-xl font-bold text-text-primary mb-6">
                      Live Scope-Change <span className="text-accent">Tracker</span>
                    </h2>
                    <p className="font-body text-body-lg text-text-secondary leading-relaxed">
                      {pricingContent.scopeIntro}
                    </p>
                  </div>

                  {/* Sample Change Log */}
                  <motion.div className="mb-12" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
                    <h3 className="font-heading text-display-md font-bold text-text-primary mb-6 flex items-center gap-3">
                      <svg className="w-7 h-7 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                      Sample Change Request Log
                    </h3>
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[700px]" role="table">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="text-left py-3 px-4 font-heading text-display-xs font-semibold text-text-primary uppercase tracking-wider">#</th>
                            <th className="text-left py-3 px-4 font-heading text-display-xs font-semibold text-text-primary uppercase tracking-wider">Date</th>
                            <th className="text-left py-3 px-4 font-heading text-display-xs font-semibold text-text-primary uppercase tracking-wider">Request</th>
                            <th className="text-left py-3 px-4 font-heading text-display-xs font-semibold text-text-primary uppercase tracking-wider">Impact</th>
                            <th className="text-center py-3 px-4 font-heading text-display-xs font-semibold text-text-primary uppercase tracking-wider">Status</th>
                            <th className="text-right py-3 px-4 font-heading text-display-xs font-semibold text-text-primary uppercase tracking-wider">Cost Δ</th>
                          </tr>
                        </thead>
                        <tbody>
                          {pricingContent.sampleChanges.map((change, index) => (
                            <motion.tr
                              key={change.id}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
                              className="border-b border-border/50 hover:bg-primary-secondary/50 transition-colors"
                            >
                              <td className="py-3 px-4 font-heading text-display-xs font-medium text-accent">CR-{String(change.id).padStart(3, '0')}</td>
                              <td className="py-3 px-4 font-body text-body-sm text-text-secondary">{change.date}</td>
                              <td className="py-3 px-4 font-body text-body-sm text-text-primary">{change.request}</td>
                              <td className="py-3 px-4 font-body text-body-sm text-text-secondary">{change.impact}</td>
                              <td className="py-3 px-4 text-center">
                                <span className={cn(
                                  'px-3 py-1 rounded-full text-capitalize font-medium',
                                  change.status === 'Approved' && 'bg-green-500/20 text-green-400 border border-green-500/30',
                                  change.status === 'Pending' && 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
                                  change.status === 'Declined' && 'bg-red-500/20 text-red-400 border border-red-500/30',
                                  change.status === 'In Review' && 'bg-blue-500/20 text-blue-400 border border-blue-500/30',
                                )}>
                                  {change.status}
                                </span>
                              </td>
                              <td className="py-3 px-4 text-right font-heading text-display-xs font-semibold">
                                <span className={cn(
                                  change.costDelta >= 0 ? 'text-green-400' : 'text-red-400'
                                )}>
                                  {change.costDelta >= 0 ? '+' : ''}${change.costDelta.toLocaleString()}
                                </span>
                              </td>
                            </motion.tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p className="font-body text-body-sm text-text-muted text-center mt-4">
                      * This is a sample log. In active projects, clients access a private dashboard with real-time updates.
                    </p>
                  </motion.div>

                  {/* Change Request Form */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                  >
                    <Card variant="default" padding="lg">
                      <CardHeader className="text-center mb-8">
                        <CardTitle className="text-display-md">Submit a Change Request</CardTitle>
                        <CardDescription className="text-body-base">
                          Have a scope change? Fill this out and we'll review within 24 hours with impact assessment.
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                          <div className="grid md:grid-cols-2 gap-6">
                            <div>
                              <label htmlFor="name" className="block font-body text-body-sm font-medium text-text-primary mb-2">
                                Your Name *
                              </label>
                              <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-lg bg-primary-secondary border border-border text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-fast"
                                placeholder="John Doe"
                              />
                            </div>
                            <div>
                              <label htmlFor="email" className="block font-body text-body-sm font-medium text-text-primary mb-2">
                                Email *
                              </label>
                              <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-lg bg-primary-secondary border border-border text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-fast"
                                placeholder="john@company.com"
                              />
                            </div>
                          </div>
                          <div className="grid md:grid-cols-2 gap-6">
                            <div>
                              <label htmlFor="projectType" className="block font-body text-body-sm font-medium text-text-primary mb-2">
                                Project Type *
                              </label>
                              <select
                                id="projectType"
                                name="projectType"
                                value={formData.projectType}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-lg bg-primary-secondary border border-border text-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-fast"
                              >
                                <option value="">Select project type</option>
                                {pricingContent.projectTypes.map(type => (
                                  <option key={type.value} value={type.value}>{type.label}</option>
                                ))}
                              </select>
                            </div>
                            <div>
                              <label htmlFor="priority" className="block font-body text-body-sm font-medium text-text-primary mb-2">
                                Priority *
                              </label>
                              <select
                                id="priority"
                                name="priority"
                                value={formData.priority}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-lg bg-primary-secondary border border-border text-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-fast"
                              >
                                <option value="low">Low — Nice to have</option>
                                <option value="medium">Medium — Should have</option>
                                <option value="high">High — Must have</option>
                                <option value="critical">Critical — Blocker</option>
                              </select>
                            </div>
                          </div>
                          <div>
                            <label htmlFor="changeDescription" className="block font-body text-body-sm font-medium text-text-primary mb-2">
                              Change Description *
                            </label>
                            <textarea
                              id="changeDescription"
                              name="changeDescription"
                              value={formData.changeDescription}
                              onChange={handleChange}
                              required
                              rows={5}
                              className="w-full px-4 py-3 rounded-lg bg-primary-secondary border border-border text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-fast resize-y"
                              placeholder="Describe the scope change you'd like to request. Be specific about what you want added, modified, or removed..."
                            />
                          </div>
                          <div className="pt-4 border-t border-border">
                            <Button
                              type="submit"
                              className="w-full sm:w-auto"
                              isLoading={formStatus === 'submitting'}
                            >
                              {formStatus === 'submitting' ? 'Submitting...' : 'Submit Change Request'}
                            </Button>
                            {formStatus === 'success' && (
                              <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mt-4 text-center font-body text-body-base text-green-400"
                              >
                                ✓ Request submitted! We'll review and respond within 24 hours with an impact assessment.
                              </motion.p>
                            )}
                            {formStatus === 'error' && (
                              <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mt-4 text-center font-body text-body-base text-red-400"
                              >
                                Something went wrong. Please try again or email us directly.
                              </motion.p>
                            )}
                          </div>
                        </form>
                      </CardContent>
                    </Card>
                  </motion.div>

                  {/* Process Explanation */}
                  <motion.div
                    className="mt-12"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                  >
                    <h3 className="font-heading text-display-md font-bold text-text-primary text-center mb-8">
                      How the <span className="text-accent">Process Works</span>
                    </h3>
                    <div className="grid md:grid-cols-4 gap-4">
                      {pricingContent.scopeProcess.map((step, index) => (
                        <motion.div
                          key={step.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                        >
                          <Card variant="outlined" padding="md" className="text-center h-full">
                            <div className="w-10 h-10 rounded-xl bg-accent/20 border border-accent/30 flex items-center justify-center mx-auto mb-4 font-heading text-display-lg font-bold text-accent">
                              {step.number}
                            </div>
                            <CardTitle className="text-display-xs mb-2">{step.title}</CardTitle>
                            <CardDescription className="text-body-sm">{step.description}</CardDescription>
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* CTA Section */}
        <section className="py-20 lg:py-32" aria-labelledby="cta-heading">
          <div className="absolute inset-0" aria-hidden="true">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/3 rounded-full blur-3xl" />
          </div>
          <div className="relative section-container text-center">
            <motion.div
              className="max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <h2 id="cta-heading" className="font-heading text-display-xl lg:text-display-2xl font-bold text-text-primary mb-6">
                Ready for <span className="text-accent">Transparent Collaboration</span>?
              </h2>
              <p className="font-body text-body-lg text-text-secondary leading-relaxed mb-10">
                Let's discuss your project with clear pricing and no surprises. Book a discovery call and get a custom estimate within 48 hours.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="/#contact"
                  className="btn-primary text-body-lg px-8 py-4"
                >
                  Start a Project <span aria-hidden="true">→</span>
                </a>
                <a
                  href="https://calendly.com/reypulgo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-body-lg px-8 py-4"
                >
                  Book a Call
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://reypulgoworkhard.github.io/rey-pulgo-portfolio/' },
                { '@type': 'ListItem', position: 2, name: 'Pricing', item: 'https://reypulgoworkhard.github.io/rey-pulgo-portfolio/pricing' },
              ],
            },
            {
              '@context': 'https://schema.org',
              '@type': 'Service',
              name: 'Business Operations & Digital Solutions Consulting',
              provider: { '@type': 'Person', name: 'Renante "Rey" Pulgo Jr.' },
              areaServed: 'Worldwide',
              description: 'Business operations, AI workflows, no-code development, digital marketing, creative design, and technical support.',
              offers: {
                '@type': 'AggregateOffer',
                priceCurrency: 'USD',
                lowPrice: '2500',
                highPrice: '7500',
                offerCount: 3,
              },
            },
            {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: [
                {
                  '@type': 'Question',
                  name: 'How does pricing work?',
                  acceptedAnswer: { '@type': 'Answer', text: 'Pricing is transparent and itemised. Starter $2,500, Professional $5,000, Enterprise $7,500+. Custom quotes after a discovery call.' },
                },
                {
                  '@type': 'Question',
                  name: 'How long does a GoHighLevel setup take?',
                  acceptedAnswer: { '@type': 'Answer', text: 'A standard GoHighLevel setup typically takes 1-3 weeks depending on scope and integrations required.' },
                },
                {
                  '@type': 'Question',
                  name: 'Can I request scope changes after starting?',
                  acceptedAnswer: { '@type': 'Answer', text: 'Yes, scope changes are tracked via the Scope-Change Tracker with impact assessment within 24 hours.' },
                },
              ],
            },
          ]),
        }}
      />
      <Footer />
    </>
  );
}