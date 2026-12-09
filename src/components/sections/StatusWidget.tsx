'use client';

import { motion } from 'framer-motion';
import { projectStatusContent, slaContent } from '@/data/portfolio';
import { Card, CardContent } from '@/components/ui/Card';
import { cn } from '@/lib/utils';

const statusStyles: Record<string, string> = {
  'In Progress': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  'In Review': 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  Completed: 'bg-green-500/10 text-green-400 border-green-500/20',
};

export function StatusWidget() {
  return (
    <section aria-labelledby="status-heading" className="py-20 lg:py-24">
      <div className="section-container">
        <motion.div
          className="max-w-2xl mx-auto text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-card border border-border text-accent text-caption font-medium uppercase tracking-wider mb-4">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Live Project Status
          </span>
          <h2 id="status-heading" className="font-heading text-display-md text-text-primary mb-4">
            No chasing for updates
          </h2>
          <p className="font-body text-body-lg text-text-secondary">
            {projectStatusContent.intro}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {projectStatusContent.projects.map((project) => (
            <Card key={project.id} padding="md">
              <CardContent>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="font-heading text-body-lg text-text-primary">{project.name}</h3>
                    <p className="font-body text-body-sm text-text-muted">{project.client}</p>
                  </div>
                  <span
                    className={cn(
                      'shrink-0 text-caption font-medium px-2.5 py-1 rounded-full border',
                      statusStyles[project.status] ?? 'bg-white/5 text-text-secondary border-border'
                    )}
                  >
                    {project.status}
                  </span>
                </div>

                <div className="mb-3">
                  <div className="flex justify-between text-caption text-text-muted mb-1">
                    <span>Progress</span>
                    <span>{project.progress}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-accent transition-all"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>

                <p className="font-body text-body-sm text-text-secondary">
                  Next: <span className="text-text-primary">{project.nextMilestone}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="text-center font-body text-body-sm text-text-muted mt-8">
          Updated {projectStatusContent.projects[0]?.updated ?? '—'} · Read-only view
        </p>

        {/* SLA summary */}
        <div className="max-w-4xl mx-auto mt-12">
          <Card variant="outlined" padding="lg">
            <CardContent>
              <h3 className="font-heading text-body-lg text-text-primary mb-4">Communication SLA</h3>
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
        </div>
      </div>
    </section>
  );
}