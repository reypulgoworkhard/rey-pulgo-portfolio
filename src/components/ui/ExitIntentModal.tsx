'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { cn, isValidEmail } from '@/lib/utils';

const STORAGE_KEY = 'rey-exit-intent-dismissed';

export function ExitIntentModal() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const dismiss = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {}
  };

  useEffect(() => {
    let triggered = false;
    const tryOpen = () => {
      if (triggered) return;
      if (typeof window === 'undefined') return;
      try {
        if (sessionStorage.getItem(STORAGE_KEY)) return;
      } catch {}
      triggered = true;
      setOpen(true);
    };

    // Exit intent: cursor leaves viewport toward top
    const onMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) tryOpen();
    };
    // Fallback: 45s timed
    const timer = window.setTimeout(tryOpen, 45000);

    document.addEventListener('mouseleave', onMouseLeave);
    return () => {
      document.removeEventListener('mouseleave', onMouseLeave);
      window.clearTimeout(timer);
    };
  }, []);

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
      const formId = process.env.NEXT_PUBLIC_FORMSPREE_LEAD_ID;
      if (!formId) throw new Error('missing form id');
      const res = await fetch(`https://formspree.io/f/${formId}`, {
        method: 'POST',
        body: JSON.stringify({ email, leadMagnet: '5-minute-audit' }),
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      });
      if (!res.ok) throw new Error('submission failed');
      setStatus('success');
      setEmail('');
      try {
        sessionStorage.setItem(STORAGE_KEY, '1');
      } catch {}
    } catch {
      setStatus('error');
      setErrorMessage('Something went wrong. Please try again later.');
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="exit-intent-title"
        >
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={dismiss}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            className="relative w-full max-w-lg bg-primary-card border border-border rounded-2xl p-6 lg:p-8 shadow-2xl"
            initial={{ scale: 0.95, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 20, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          >
            <button
              onClick={dismiss}
              aria-label="Close"
              className="absolute top-4 right-4 text-text-muted hover:text-text-primary transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-caption font-medium uppercase tracking-wider mb-4">
              Free Lead Magnet
            </span>
            <h2 id="exit-intent-title" className="font-heading text-display-md font-bold text-text-primary mb-3">
              Get a Free <span className="text-accent">5-Minute Web Performance &amp; Conversion Audit</span>
            </h2>
            <p className="font-body text-body-base text-text-secondary mb-6">
              Before you go — I'll review your site's speed, UX, and conversion bottlenecks and send back a concise, actionable report. No spam, no obligation.
            </p>

            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-4 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 text-body-sm font-medium text-center"
                >
                  ✓ You're on the list. Your audit will arrive shortly.
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col sm:flex-row gap-3"
                >
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={status === 'loading'}
                    className={cn(
                      'flex-1 px-4 py-3 rounded-xl bg-primary-secondary border border-border text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent font-body text-body-base',
                      status === 'error' && 'border-red-500/50'
                    )}
                  />
                  <Button type="submit" isLoading={status === 'loading'} className="whitespace-nowrap px-6 py-3">
                    Send My Audit
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>

            {status === 'error' && errorMessage && (
              <p className="mt-3 font-body text-caption text-red-400">{errorMessage}</p>
            )}

            <p className="mt-4 font-body text-caption text-text-muted text-center">
              Unsubscribe anytime. Your email is never shared.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
