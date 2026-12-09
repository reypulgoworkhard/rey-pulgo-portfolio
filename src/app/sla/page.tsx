'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { slaContent } from '@/data/portfolio';
import { Card, CardContent } from '@/components/ui/Card';

export default function SlaPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen pt-16">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32" aria-labelledby="sla-hero-heading">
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
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Communication SLA
              </span>
              <h1 id="sla-hero-heading" className="font-heading text-display-xl lg:text-display-2xl font-bold text-text-primary mb-6">
                Our <span className="text-accent">Response Commitment</span>
              </h1>
              <p className="font-body text-body-lg text-text-secondary leading-relaxed max-w-2xl mx-auto">
                {slaContent.responseCommitment}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Channels */}
        <section className="pb-20 lg:pb-24" aria-labelledby="sla-channels-heading">
          <div className="section-container max-w-2xl mx-auto">
            <Card variant="outlined" padding="lg">
              <CardContent>
                <h2 id="sla-channels-heading" className="font-heading text-body-lg text-text-primary mb-4">
                  Response times by channel
                </h2>
                <ul className="space-y-2 mb-4">
                  {slaContent.channels.map((channel) => (
                    <li key={channel.name} className="flex justify-between font-body text-body-base">
                      <span className="text-text-secondary">{channel.name}</span>
                      <span className="text-accent">{channel.target}</span>
                    </li>
                  ))}
                </ul>
                <p className="font-body text-body-sm text-text-muted">{slaContent.note}</p>
              </CardContent>
            </Card>
            <p className="text-center font-body text-body-base text-text-secondary mt-8">
              Have an urgent request?{' '}
              <Link href="/#contact" className="text-accent hover:underline">
                Message me directly
              </Link>{' '}
              and it gets acknowledged same-day.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}