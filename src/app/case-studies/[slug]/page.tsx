import CaseStudyContent from './CaseStudyContent';
import { personalInfo, projectsContent } from '@/data/portfolio';

const siteUrl = 'https://reypulgoworkhard.github.io/rey-pulgo-portfolio';

export function generateStaticParams() {
  return [
    { slug: 'ai-content-pipeline' },
    { slug: 'operations-framework' },
    { slug: 'ghl-migration' },
    { slug: 'clinical-admin-support' },
  ];
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const project = projectsContent.projects.find((p) => p.id === params.slug);

  // Unknown slug: CaseStudyContent renders its own not-found state; no schema to emit.
  if (!project) {
    return <CaseStudyContent />;
  }

  const caseStudyUrl = `${siteUrl}/case-studies/${params.slug}/`;

  const jsonLdCreativeWork = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.description,
    url: caseStudyUrl,
    image: `${siteUrl}${project.image}`,
    keywords: project.technologies.join(', '),
    creator: {
      '@type': 'Person',
      name: personalInfo.name,
      url: `${siteUrl}/`,
    },
  };

  const jsonLdBreadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: project.title, item: caseStudyUrl },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdCreativeWork) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />
      <CaseStudyContent />
    </>
  );
}
