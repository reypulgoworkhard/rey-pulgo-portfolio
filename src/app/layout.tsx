import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { SITE_URL, SITE_DOMAIN, SITE_NAME } from '@/lib/site-config';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
  preload: true,
});

export const viewport: Viewport = {
  themeColor: '#131211',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'RENANTE "REY" PULGO JR. | Business Operations & AI-Enabled Digital Solutions Professional',
    template: '%s | REY PULGO',
  },
  description: "I don't just complete tasks. I help businesses organize, operate, and grow through reliable support, efficient processes, intelligent technology, and practical digital solutions. Business Operations, AI Workflows, No-Code Development, Digital Marketing, Creative Design, and Technical Support.",
  keywords: [
    'Business Operations',
    'AI Workflows',
    'No-Code Development',
    'Digital Marketing',
    'Creative Design',
    'Technical Support',
    'Virtual Assistant',
    'Executive Assistant',
    'Operations Management',
    'Process Automation',
    'AI Integration',
    'ChatGPT',
    'Claude',
    'Midjourney',
    'Notion',
    'Airtable',
    'Zapier',
    'GoHighLevel',
    'Webflow',
    'Figma',
    'Canva',
    'Adobe Creative Suite',
  ],
  authors: [{ name: 'Renante "Rey" Pulgo Jr.' }],
  creator: 'Renante "Rey" Pulgo Jr.',
  publisher: 'REY PULGO',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    title: 'RENANTE "REY" PULGO JR. | Business Operations & AI-Enabled Digital Solutions Professional',
    description: "I don't just complete tasks. I help businesses organize, operate, and grow through reliable support, efficient processes, intelligent technology, and practical digital solutions.",
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'REY PULGO - Business Operations & AI-Enabled Digital Solutions Professional',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RENANTE "REY" PULGO JR. | Business Operations & AI-Enabled Digital Solutions',
    description: "I don't just complete tasks. I help businesses organize, operate, and grow through reliable support, efficient processes, intelligent technology, and practical digital solutions.",
    images: ['/og-image.png'],
    creator: '@reypulgo',
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
  verification: {
    google: 'google-site-verification-code',
  },
  category: 'Business Services',
  classification: 'Professional Portfolio',
};

import { ExitIntentModal } from '@/components/ui/ExitIntentModal';
import { ParticleCursor } from '@/components/ui/ParticleCursor';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} scroll-smooth`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
        {/* Preload critical assets */}
        <link rel="preload" as="image" href="/hero-bg.jpg" />
        {/* Privacy-conscious analytics: Plausible, cookieless (<1KB), no consent banner */}
        <script defer data-domain={process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN || SITE_DOMAIN} src="https://plausible.io/js/script.js" />
      </head>
      <body className="font-body text-text-primary bg-primary antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Renante "Rey" Pulgo Jr.',
              alternateName: 'REY PULGO',
              url: `${SITE_URL}/`,
              image: `${SITE_URL}/profile.jpg`,
              sameAs: [
                'https://linkedin.com/in/reypulgo',
                'https://github.com/reypulgo',
                'https://twitter.com/reypulgo',
                'https://facebook.com/reypulgo',
              ],
              jobTitle: 'Business Operations & AI-Enabled Digital Solutions Professional',
              worksFor: {
                '@type': 'Organization',
                name: 'REY PULGO Consulting',
              },
              knowsAbout: [
                'Business Operations',
                'AI Workflows',
                'No-Code Development',
                'Digital Marketing',
                'Creative Design',
                'Technical Support',
                'Executive Assistance',
                'Process Automation',
                'Project Management',
                'Client Relations',
              ],
              description: "I don't just complete tasks. I help businesses organize, operate, and grow through reliable support, efficient processes, intelligent technology, and practical digital solutions.",
              email: 'mailto:reypulgoworkhard@gmail.com',
              telephone: '+63-9XX-XXX-XXXX',
              address: {
                '@type': 'PostalAddress',
                addressCountry: 'PH',
                addressRegion: 'Metro Manila',
              },
            }),
          }}
        />
        {children}
        <ExitIntentModal />
        <ParticleCursor color="#ffffff" particleCount={3} maxSize={4} />
        <script
          dangerouslySetInnerHTML={{
            __html: `if ('serviceWorker' in navigator) { window.addEventListener('load', function(){ navigator.serviceWorker.register('/sw.js').catch(function(){}); }); }`,
          }}
        />
      </body>
    </html>
  );
}