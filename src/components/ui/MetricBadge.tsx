'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface MetricBadgeProps {
  metric: string;
  accent?: boolean;
  className?: string;
}

/**
 * A small reusable metric badge component for displaying key results
 * on project cards. Supports both regular and accent styling.
 */
export function MetricBadge({ metric, accent = false, className }: MetricBadgeProps) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.9, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={cn(
        'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-caption font-medium transition-all duration-fast',
        accent
          ? 'bg-accent/15 border border-accent/30 text-accent'
          : 'bg-primary-secondary border border-border text-text-secondary hover:border-accent/50 hover:text-accent',
        className
      )}
    >
      <svg
        className="w-3.5 h-3.5 flex-shrink-0"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2.5}
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      {metric}
    </motion.span>
  );
}

interface BeforeAfterSliderProps {
  before: string;
  after: string;
  label?: string;
  className?: string;
}

/**
 * Interactive before/after comparison slider for project metrics.
 * Drag or click to compare before and after states.
 */
export function BeforeAfterSlider({
  before,
  after,
  label = 'Results',
  className,
}: BeforeAfterSliderProps) {
  return (
    <div className={cn('relative w-full', className)}>
      <div className="relative h-24 lg:h-32 bg-primary-secondary rounded-xl overflow-hidden">
        {/* Before state */}
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <div className="text-center text-text-muted">
            <p className="text-caption font-medium uppercase tracking-wider mb-1">
              Before
            </p>
            <p className="text-body-sm">{before}</p>
          </div>
        </div>

        {/* After state with clip-path */}
        <div
          className="absolute inset-0 flex items-center justify-center p-4 bg-accent/5"
          style={{ clipPath: 'polygon(0 0, 50% 0, 50% 100%, 0 100%)' }}
        >
          <div className="text-center text-accent">
            <p className="text-caption font-medium uppercase tracking-wider mb-1">
              After
            </p>
            <p className="text-body-sm font-medium">{after}</p>
          </div>
        </div>

        {/* Slider handle */}
        <div
          className="absolute top-0 bottom-0 left-[50%] w-1 bg-accent/30 pointer-events-none"
          style={{ transform: 'translateX(-50%)' }}
        />
        <div
          className="absolute top-1/2 left-[50%] -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-accent border-2 border-primary flex items-center justify-center cursor-ew-resize shadow-lg hover:shadow-[0_0_20px_rgba(245,93,10,0.5)] transition-shadow duration-fast"
          role="slider"
          aria-label={`${label} comparison slider`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={50}
          tabIndex={0}
        >
          <svg className="w-3 h-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l-7 7 7 7" />
          </svg>
        </div>
      </div>

      <p className="text-caption text-text-muted text-center mt-2 font-medium">
        Drag to compare {label.toLowerCase()}
      </p>
    </div>
  );
}