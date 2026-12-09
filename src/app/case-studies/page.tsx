import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { caseStudiesContent } from '@/data/portfolio';
import { Card, CardContent } from '@/components/ui/Card';

export default function CaseStudiesPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen pt-16">
        <section className="py-16 lg:py-24">
          <div className="section-container max-w-4xl">
            <h1 className="font-heading text-display-xl font-bold text-text-primary mb-2">Case Studies</h1>
            <p className="font-body text-body-lg text-text-secondary mb-10">In-depth walkthroughs of selected projects.</p>
            <div className="space-y-6">
              {caseStudiesContent.caseStudies.map((cs) => (
                <Card key={cs.slug} variant="default" padding="lg">
                  <CardContent>
                    <h2 className="font-heading text-display-sm font-bold text-text-primary mb-2">
                      <Link href={`/case-studies/${cs.slug}`} className="hover:text-accent transition-colors">{cs.title}</Link>
                    </h2>
                    <p className="font-body text-body-base text-text-secondary">{cs.challenge}</p>
                    <Link href={`/case-studies/${cs.slug}`} className="inline-block mt-4 text-accent font-body text-body-sm hover:underline">Read case study →</Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}