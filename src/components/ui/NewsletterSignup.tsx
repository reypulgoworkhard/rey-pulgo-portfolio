'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { cn, isValidEmail } from '@/lib/utils';

export function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim() || !isValidEmail(email)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      const formId = process.env.NEXT_PUBLIC_FORMSPREE_NEWSLETTER_ID;
      if (!formId) throw new Error('missing form id');
      const res = await fetch(`https://formspree.io/f/${formId}`, {
        method: 'POST',
        body: JSON.stringify({ email, name, source: 'newsletter' }),
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      });
      if (!res.ok) throw new Error('submission failed');
      setStatus('success');
      setEmail('');
      setName('');
    } catch (err) {
      setStatus('error');
      setErrorMessage('Something went wrong. Please try again later.');
    }
  };

  return (
    <div className="bg-primary-card border border-border rounded-2xl p-6 lg:p-8 relative overflow-hidden">
      <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-accent/5 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-xl mx-auto text-center relative z-10">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-caption font-medium uppercase tracking-wider mb-4">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          Stay Updated
        </span>
        <h3 className="font-heading text-display-md font-bold text-text-primary mb-3">
          Get Operations & AI Insights <span className="text-accent">Directly in Your Inbox</span>
        </h3>
        <p className="font-body text-body-base text-text-secondary mb-6">
          Practical strategies on business operations, project management systems, and AI workflows. No spam, unsubscribe anytime.
        </p>

        <AnimatePresence mode="wait">
          {status === 'success' ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="p-4 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 text-body-sm font-medium"
            >
              ✓ Thank you for subscribing! You're on the list.
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3"
            >
              <input
                type="text"
                placeholder="Your name (optional)"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="px-4 py-3 rounded-xl bg-primary-secondary border border-border text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent font-body text-body-base flex-1"
                disabled={status === 'loading'}
              />
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="px-4 py-3 rounded-xl bg-primary-secondary border border-border text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent font-body text-body-base flex-1"
                disabled={status === 'loading'}
              />
              <Button
                type="submit"
                isLoading={status === 'loading'}
                className="whitespace-nowrap px-6 py-3"
              >
                Subscribe
              </Button>
            </motion.form>
          )}
        </AnimatePresence>

        {status === 'error' && errorMessage && (
          <p className="mt-3 font-body text-caption text-red-400">{errorMessage}</p>
        )}
      </div>
    </div>
  );
}
