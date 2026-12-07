import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ServiceWorkerRegister } from '@/components/layout/ServiceWorkerRegister';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Services } from '@/components/sections/Services';
import { AIWorkflows } from '@/components/sections/AIWorkflows';
import { WhyWorkWithMe } from '@/components/sections/WhyWorkWithMe';
import { Experience } from '@/components/sections/Experience';
import { Skills } from '@/components/sections/Skills';
import { Projects } from '@/components/sections/Projects';
import { Testimonials } from '@/components/sections/Testimonials';
import { Process } from '@/components/sections/Process';
import { Education } from '@/components/sections/Education';
import { Contact } from '@/components/sections/Contact';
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
        <Experience />
        <Skills />
        <Projects />
        <Testimonials />
        <Process />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}