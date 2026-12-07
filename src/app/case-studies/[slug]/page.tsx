import CaseStudyContent from './CaseStudyContent';

export function generateStaticParams() {
  return [
    { slug: 'ai-content-pipeline' },
    { slug: 'operations-framework' },
    { slug: 'ghl-migration' },
    { slug: 'clinical-admin-support' },
  ];
}

export default function CaseStudyPage() {
  return <CaseStudyContent />;
}
