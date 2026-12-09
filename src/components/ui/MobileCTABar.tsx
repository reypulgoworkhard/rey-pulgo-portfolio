'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useIsMobile } from '@/hooks/useIsMobile';

const DISMISS_KEY = 'rey-mobile-cta-dismissed';

/**
 * Mobile-only sticky quick-action bar docked to the bottom of the viewport.
 *
 * Rationale: on mobile the "Book Call" / contact form and the pricing (Get
 * Quote) page are buried under long scrolls, which suppresses conversion.
 * A subtle bottom-docked bar keeps both primary actions one tap away.
 *
 * Behaviour:
 * - Renders on mobile only (< lg / 1024px), matching useIsMobile.
 * - Slides up after the visitor scrolls past the hero.
 * - Hides automatically when the #contact section is in view (no point
 *   offering a "Book Call" button that scrolls to a form they can already see).
 * - Dismissible with a one-tap × that persists for the session.
 *
 * Desktop is untouched — the bar uses `md:hidden` and the isMobile guard so it
 * never appears or reserves space on larger screens.
 */
export function MobileCTABar() {
  const isMobile = useIsMobile();
  const [scrolled, setScrolled] = useState(false);
  const [contactInView, setContactInView] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  // Hydrate the dismissed flag from sessionStorage after mount (avoids a
  // hydration mismatch where the server default of false leaks through).
  useEffect(() => {
    try {
      if (sessionStorage.getItem(DISMISS_KEY)) setDismissed(true);
    } catch {}
  }, []);

  // Slide up once the visitor has scrolled past the hero.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 480);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Hide the bar while the contact section is visible on screen.
  useEffect(() => {
    const target = document.querySelector('#contact');
    if (!target || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setContactInView(entry.isIntersecting),
      { threshold: 0.25 }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const visible = isMobile && scrolled && !contactInView && !dismissed;

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const dismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem(DISMISS_KEY, '1');
    } catch {}
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 96, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 96, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 30 }}
          className="md:hidden fixed inset-x-0 bottom-0 z-[90] px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3"
          role="region"
          aria-label="Quick actions"
        >
          <div className="relative flex items-stretch gap-3 rounded-2xl bg-primary-card/95 border border-border px-3 py-2.5 shadow-2xl shadow-black/40 backdrop-blur-md">
            {/* Dismiss */}
            <button
              onClick={dismiss}
              aria-label="Dismiss quick actions"
              className="absolute -top-2.5 right-3 w-6 h-6 rounded-full bg-primary-card border border-border text-text-muted hover:text-text-primary transition-colors flex items-center justify-center"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Book Call → jump to the contact form */}
            <button
              onClick={scrollToContact}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-accent text-white text-body-base font-medium hover:bg-accent-hover active:scale-[0.98] transition-all"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.129a11.042 11.042 0 005.516 5.516l1.129-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Book Call
            </button>

            {/* Get Quote → pricing / quote page */}
            <Link
              href="/pricing"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-primary-secondary border border-border text-text-primary text-body-base font-medium hover:border-border-light active:scale-[0.98] transition-all"
            >
              <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Get Quote
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
