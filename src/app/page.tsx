import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ServiceWorkerRegister } from '@/components/layout/ServiceWorkerRegister';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Services } from '@/components/sections/Services';
import { AIWorkflows } from '@/components/sections/AIWorkflows';
import { WhyWorkWithMe } from '@/components/sections/WhyWorkWithMe';
import { Testimonials } from '@/components/sections/Testimonials';
import { Experience } from '@/components/sections/Experience';
import { Skills } from '@/components/sections/Skills';
import { Projects } from '@/components/sections/Projects';
import { Process } from '@/components/sections/Process';
import { Education } from '@/components/sections/Education';
import { StatusWidget } from '@/components/sections/StatusWidget';
import { Contact } from '@/components/sections/Contact';
import { MobileCTABar } from '@/components/ui/MobileCTABar';
import { pricingContent } from '@/data/portfolio';

export default function Home() {
  const siteUrl = 'https://reypulgoworkhard.github.io/rey-pulgo-portfolio';

  const jsonLdBreadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
    ],
  };

  const jsonLdFaq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: pricingContent.faq.slice(0, 2).map((item) => ({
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />
      <ServiceWorkerRegister />
      <Navbar />
      <main id="main-content" className="min-h-screen">
        <Hero />
        <About />
        <Services />
        <AIWorkflows />
        <WhyWorkWithMe />
        <Testimonials />
        <Experience />
        <Skills />
        <Projects />
        <Testimonials />
        <Process />
        <Education />
        <StatusWidget />
        <Contact />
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
              ],
            },
            {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: [
                {
                  '@type': 'Question',
                  name: 'How long does a GoHighLevel setup take?',
                  acceptedAnswer: { '@type': 'Answer', text: 'A standard GoHighLevel setup typically takes 1-3 weeks depending on scope and integrations required.' },
                },
                {
                  '@type': 'Question',
                  name: 'What services do you offer?',
                  acceptedAnswer: { '@type': 'Answer', text: 'Business operations, AI workflows, no-code development, digital marketing, creative design, and technical support.' },
                },
              ],
            },
          ]),
        }}
      />
      <Footer />
      {/* Bottom padding so the fixed mobile CTA bar never covers the footer */}
      <div className="md:hidden h-20" aria-hidden="true" />
      <MobileCTABar />
    </>
  );
}