'use client';

import Link from 'next/link';
import { personalInfo, socialLinks } from '@/data/portfolio';
import { cn } from '@/lib/utils';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    services: [
      { label: 'Business Operations', href: '#services' },
      { label: 'Project Management', href: '#services' },
      { label: 'CRM & Automation', href: '#services' },
      { label: 'Social Media & Marketing', href: '#services' },
      { label: 'Creative Design & Video', href: '#services' },
      { label: 'Customer Support', href: '#services' },
    ],
    company: [
      { label: 'About Me', href: '#about' },
      { label: 'Experience', href: '#experience' },
      { label: 'Projects', href: '#projects' },
      { label: 'AI Workflows', href: '#ai' },
      { label: 'How I Work', href: '#process' },
      { label: 'SLA', href: '/sla' },
      { label: 'Pricing', href: '/pricing' },
    ],
    resources: [
      { label: 'View Resume', href: personalInfo.resumePath, download: true },
      { label: 'Contact', href: '#contact' },
    ],
  };

  const socialIcons = {
    linkedin: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
    github: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
      </svg>
    ),
    facebook: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12S0 5.446 0 12.073c0 5.992 3.88 10.954 9.123 11.626v-8.292H7.077V12h2.537V9.797c0-2.506 1.492-3.89 3.774-3.89 1.066 0 2.237.195 2.237.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v8.292C20.12 23.027 24 18.065 24 12.073z"/>
      </svg>
    ),
    twitter: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
      </svg>
    ),
  };

  return (
    <footer className="bg-primary-secondary border-t border-border" role="contentinfo">
      <div className="section-container py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <Link href="#home" className="font-heading text-display-sm font-semibold text-text-primary mb-4 block" aria-label="Rey Pulgo - Home">
              REY<span className="text-accent">.</span>
            </Link>
            <p className="font-body text-body-base text-text-secondary mb-6 max-w-xs">
              Helping businesses work smarter through organized operations, intelligent digital systems, AI-powered workflows, and creative solutions.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((social, index) => {
                const key = social.platform.toLowerCase().replace(/\s+/g, '').replace('/', '');
                const icon = socialIcons[key as keyof typeof socialIcons];
                return icon ? (
                  <a
                    key={social.platform}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-secondary hover:text-accent transition-colors duration-fast"
                    aria-label={social.ariaLabel}
                  >
                    {icon}
                  </a>
                ) : null;
              })}
            </div>
          </div>

          {/* Services */}
          <nav aria-label="Services">
            <h3 className="font-heading text-display-sm font-semibold text-text-primary mb-4">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="font-body text-body-base text-text-secondary hover:text-accent transition-colors duration-fast"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Company">
            <h3 className="font-heading text-display-sm font-semibold text-text-primary mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="font-body text-body-base text-text-secondary hover:text-accent transition-colors duration-fast"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Resources & Contact */}
          <div>
            <h3 className="font-heading text-display-sm font-semibold text-text-primary mb-4">Resources</h3>
            <ul className="space-y-3 mb-8">
              {footerLinks.resources.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    download={item.download}
                    className="font-body text-body-base text-text-secondary hover:text-accent transition-colors duration-fast"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="font-heading text-display-sm font-semibold text-text-primary mb-4">Contact</h3>
            <address className="font-body text-body-base text-text-secondary not-italic space-y-2">
              <p>Cebu City, Philippines</p>
              <a href="mailto:reypulgoworkhard@gmail.com" className="hover:text-accent transition-colors duration-fast">reypulgoworkhard@gmail.com</a>
              <a href="tel:+639603266366" className="hover:text-accent transition-colors duration-fast">+63 960 326 6366</a>
            </address>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 lg:mt-16 pt-8 lg:pt-12 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-body text-body-sm text-text-muted">
              © {currentYear} Renante "Rey" Pulgo Jr. All rights reserved.
            </p>
            <div className="flex flex-col md:flex-row items-center gap-4">
              <Link
                href="/sla"
                className="font-body text-body-sm text-accent bg-accent/10 px-3 py-1 rounded-full border border-accent/20 hover:bg-accent/20 transition-colors duration-fast"
              >
                We reply within 24h — see our SLA
              </Link>
              <p className="font-body text-body-sm text-text-muted">
                Built with Next.js, Tailwind CSS, and Framer Motion
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}