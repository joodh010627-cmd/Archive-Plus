import { cn } from '@/lib/cn';
import { ChevronRight } from '@/components/graphics/Icons';

interface SectionHeadProps {
  title: string;
  /** Latin kicker set in the display face — the system's only decorative type. */
  latin?: string;
  moreLabel?: string;
  moreHref?: string;
  inverse?: boolean;
  className?: string;
}

/**
 * Section titles sit immediately above their content with no decorative
 * whitespace, per the design doc's whitespace rule.
 */
export function SectionHead({
  title,
  latin,
  moreLabel = '더보기',
  moreHref,
  inverse = false,
  className,
}: SectionHeadProps) {
  return (
    <div className={cn('flex items-end justify-between gap-4', className)}>
      <div className="min-w-0">
        {latin && (
          <p
            className={cn(
              'mb-1.5 font-display text-[13px] uppercase leading-none tracking-[0.14em] md:text-[15px]',
              inverse ? 'text-canvas/55' : 'text-mute',
            )}
          >
            {latin}
          </p>
        )}
        <h2 className={cn('t-heading-xl', inverse ? 'text-canvas' : 'text-ink')}>{title}</h2>
      </div>

      {moreHref && (
        <a
          href={moreHref}
          className={cn(
            'group inline-flex shrink-0 items-center gap-0.5 pb-1 text-[13px] font-medium transition-colors md:text-[14px]',
            inverse ? 'text-canvas/70 hover:text-canvas' : 'text-mute hover:text-ink',
          )}
        >
          {moreLabel}
          <ChevronRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </a>
      )}
    </div>
  );
}
