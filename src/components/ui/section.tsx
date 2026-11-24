import type { ReactNode } from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { cn } from '@/lib/utils';

// Shared building blocks for public marketing sections (design system).

export const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE, delay: i * 0.06 } }),
};

/** Fades content up once when it scrolls into view. Static when reduced motion is preferred. */
export const Reveal = ({
  children,
  className,
  index = 0,
  as = 'div',
}: {
  children: ReactNode;
  className?: string;
  index?: number;
  as?: 'div' | 'li' | 'article';
}) => {
  const reduce = useReducedMotion();
  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }
  const M = motion[as];
  return (
    <M className={className} variants={fadeUp} custom={index} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}>
      {children}
    </M>
  );
};

export const Eyebrow = ({ children, className }: { children: ReactNode; className?: string }) => (
  <span className={cn('eyebrow', className)}>{children}</span>
);

/**
 * Stage marker — the site reads as one continuous production line.
 * A hairline rule with the stage numeral, label and a trace terminal pad.
 */
export const StageMark = ({ stage, label, className }: { stage: string; label: string; className?: string }) => (
  <div className={cn('mb-12 flex items-center gap-4 border-t border-border pt-4 md:mb-16', className)} aria-hidden="true">
    <span className="font-editorial text-base italic leading-none text-primary">{stage}</span>
    <span className="kicker">{label}</span>
    <span className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
    <span className="h-1.5 w-1.5 rotate-45 border border-primary" />
  </div>
);

/** Standard section heading: eyebrow, title (with optional green highlight) and lead text. */
export const SectionHeader = ({
  eyebrow,
  title,
  highlight,
  description,
  align = 'left',
  className,
  action,
  stage,
  stageLabel,
}: {
  eyebrow?: string;
  title: ReactNode;
  highlight?: string;
  description?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
  action?: ReactNode;
  stage?: string;
  stageLabel?: string;
}) => (
  <>
    {stage && <StageMark stage={stage} label={stageLabel ?? eyebrow ?? ''} />}
    <Reveal
      className={cn(
        'mb-12 md:mb-16',
        align === 'center' ? 'mx-auto max-w-3xl text-center' : 'flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between',
        className,
      )}
    >
      <div className={cn(align === 'left' && 'max-w-2xl')}>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2 className="heading-lg mt-4">
          {title} {highlight && <span className="text-primary">{highlight}</span>}
        </h2>
        {description && <p className={cn('lead mt-5', align === 'center' && 'mx-auto max-w-2xl')}>{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  </>
);
