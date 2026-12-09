import { notFound } from 'next/navigation';
import { caseStudiesContent } from '@/data/portfolio';
import CaseStudyClient from './CaseStudyClient';

export function generateStaticParams() {
  return caseStudiesContent.caseStudies.map((cs) => ({ slug: cs.slug }));
}

const BASE_URL = 'https://reypulgoworkhard.github.io/rey-pulgo-portfolio';

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const caseStudy = caseStudiesContent.caseStudies.find((cs) => cs.slug === params.slug);

  if (!caseStudy) notFound();

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: caseStudy.title,
      description: caseStudy.challenge,
      url: `${BASE_URL}/case-studies/${caseStudy.slug}`,
      author: { '@type': 'Person', name: 'Renante "Rey" Pulgo Jr.' },
      about: caseStudy.industry,
      keywords: caseStudy.technologies.join(', '),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Case Studies', item: `${BASE_URL}/case-studies` },
        { '@type': 'ListItem', position: 3, name: caseStudy.title, item: `${BASE_URL}/case-studies/${caseStudy.slug}` },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CaseStudyClient caseStudy={caseStudy} />
    </>
  );
}
