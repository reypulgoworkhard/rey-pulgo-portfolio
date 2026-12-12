'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { personalInfo, heroContent } from '@/data/portfolio';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export function Hero() {
  const [mounted, setMounted] = useState(false);
  const [imageSrc, setImageSrc] = useState(personalInfo.profileImage);
  const profileImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const base = window.location.pathname.includes('/rey-pulgo-portfolio') ? '/rey-pulgo-portfolio' : '';
    const relativePath = personalInfo.profileImage.startsWith('/rey-pulgo-portfolio')
      ? personalInfo.profileImage.replace('/rey-pulgo-portfolio', '')
      : personalInfo.profileImage;
    setImageSrc(`${base}${relativePath}`);
  }, []);

  const floatAnimation = {
    initial: { y: 0 },
    animate: { y: [-20, 20, -20] },
    transition: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
  };

  const glowOrbVariants = {
    initial: { scale: 0.8, opacity: 0 },
    animate: { scale: [1, 1.1, 1], opacity: [0.3, 0.4, 0.3] },
    transition: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
      aria-labelledby="hero-heading"
    >
      {/* Background Elements */}
      <div className="absolute inset-0" aria-hidden="true">
        {/* Glowing Orbs */}
        <motion.div
          className="glow-orb glow-orb-orange"
          style={{ width: '600px', height: '600px', top: '-100px', right: '-100px' }}
          variants={glowOrbVariants}
          initial="initial"
          animate="animate"
        />
        <motion.div
          className="glow-orb glow-orb-amber"
          style={{ width: '400px', height: '400px', bottom: '10%', left: '-50px' }}
          variants={glowOrbVariants}
          initial="initial"
          animate="animate"
          transition={{ delay: 2 }}
        />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              linear-gradient(rgba(245, 93, 10, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(245, 93, 10, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px',
          }}
        />

        {/* Noise Texture */}
        <div className="absolute inset-0 noise-overlay" />
      </div>

      <div className="relative section-container py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <motion.span
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-card border border-border text-accent text-caption font-medium uppercase tracking-wider mb-8"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
              >
                <span className="relative">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  Available for new projects
                </span>
              </motion.span>

              <motion.h1
                id="hero-heading"
                className="font-heading text-display-xl font-bold text-text-primary mb-6 leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
              >
                YOUR BUSINESS DESERVES{' '}
                <span className="text-accent">MORE THAN JUST SUPPORT.</span>
              </motion.h1>

              <motion.p
                className="font-heading text-display-md text-text-secondary mb-8 max-w-xl font-medium"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
              >
                OPERATIONS. DIGITAL SYSTEMS. AI-POWERED SOLUTIONS. CREATIVE EXECUTION.
              </motion.p>

              <motion.div
                className="font-body text-body-lg text-text-secondary mb-10 max-w-2xl leading-relaxed"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
              >
                I&apos;m Rey Pulgo, a business operations and digital solutions professional with over a decade of experience across logistics, project management, customer service, technical support, digital marketing, and administrative operations.
                <br /><br />
                I combine real-world business experience with modern digital tools and Artificial Intelligence to help businesses stay organized, operate efficiently, and execute better.
              </motion.div>

              <motion.div
                className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-16"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
              >
                <Button size="lg" rightIcon={<span>→</span>} className="group">
                  Let&apos;s Work Together
                </Button>
                <Link
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <Button variant="secondary" size="lg">
                    Explore My Services
                  </Button>
                </Link>
                <Link
                  href={personalInfo.resumePath}
                  download
                  className="btn-ghost text-body-base"
                >
                  View Resume
                </Link>
              </motion.div>

              {/* Professional Highlights */}
              <motion.div
                className="grid grid-cols-2 gap-4 sm:gap-6 items-stretch"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7, ease: 'easeOut' }}
              >
                {heroContent.highlights.map((highlight, index) => (
                  <div
                    key={`highlight-${index}`}
                    className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-border/50 bg-primary-card/50 p-5 backdrop-blur-sm transition-colors duration-300 hover:border-accent/40 sm:p-6"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="mb-auto flex flex-col">
                      <div className="font-heading text-[clamp(1.25rem,2.6vw,1.75rem)] font-bold leading-tight break-words text-accent">
                        {highlight.label}
                      </div>
                      <div className="mt-1 font-body text-body-sm leading-snug text-text-secondary">
                        {highlight.value}
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>

          {/* Right Side - Profile Visual */}
          <div className="relative z-10 flex justify-center lg:justify-end">
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
            >
              {/* Decorative Ring */}
              <div className="absolute -inset-4 border border-accent/20 rounded-full animate-pulse-slow" />
              <div className="absolute -inset-8 border border-accent/10 rounded-full animate-pulse-slow" style={{ animationDelay: '1.5s' }} />

              {/* Profile Image Placeholder */}
              <div className="relative w-80 h-80 sm:w-96 sm:h-96 lg:w-[32rem] lg:h-[32rem] rounded-2xl overflow-hidden bg-primary-card border border-border">
                {mounted ? (
                  <img
                    ref={profileImgRef}
                    src={imageSrc}
                    alt="Rey Pulgo - Business Operations & Digital Solutions Professional"
                    width={512}
                    height={512}
                    fetchPriority="high"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      const sibling = e.currentTarget.nextElementSibling as HTMLElement;
                      if (sibling) sibling.style.display = 'flex';
                    }}
                  />
                ) : null}
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-text-secondary bg-gradient-to-br from-primary-card to-primary-secondary"
                  style={{ display: mounted ? 'none' : 'flex' }}
                >
                  <div className="w-24 h-24 rounded-full border-2 border-accent/30 flex items-center justify-center">
                    <svg className="w-12 h-12 text-accent/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <span className="font-body text-body-sm">Profile Photo</span>
                  <span className="font-body text-caption text-text-muted">Add your photo to /public/images/profile/</span>
                </div>

                {/* Accent corner */}
                <div className="absolute top-0 right-0 w-24 h-24 border-t-4 border-r-4 border-accent rounded-tr-2xl" />
                <div className="absolute bottom-0 left-0 w-24 h-24 border-b-4 border-l-4 border-accent rounded-bl-2xl" />
              </div>

              {/* Floating Badges */}
              <motion.div
                className="absolute -bottom-6 -left-6 sm:-bottom-8 sm:-left-8"
                animate={floatAnimation}
                style={{ animationDelay: '1s' }}
              >
                <div className="bg-primary-card border border-border rounded-xl p-4 sm:p-5 shadow-card flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                    <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-heading text-display-sm font-bold text-text-primary">17K+</div>
                    <div className="font-body text-body-sm text-text-secondary">Followers</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6"
                animate={floatAnimation}
                style={{ animationDelay: '2s' }}
              >
                <div className="bg-primary-card border border-border rounded-xl p-4 sm:p-5 shadow-card flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                    <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-heading text-display-sm font-bold text-text-primary">10+</div>
                    <div className="font-body text-body-sm text-text-secondary">Years Exp.</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          aria-hidden="true"
        >
          <span className="font-body text-caption uppercase tracking-wider">Scroll to explore</span>
          <motion.div
            className="w-6 h-10 border-2 border-border rounded-full flex justify-center pt-2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <div className="w-1.5 h-1.5 bg-accent rounded-full" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}