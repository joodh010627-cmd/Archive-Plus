import { cn } from '@/lib/cn';
import { CATEGORY_LABEL, type CategoryId } from '@/data/content';

/**
 * Category marker on article rows. Outlined, not filled — the design system
 * keeps solid ink scarce, and a grid of filled tags would spend it all.
 */
export function CategoryTag({
  category,
  inverse = false,
  className,
}: {
  category: CategoryId;
  inverse?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center rounded-pill border px-2.5 py-1 text-[11px] font-medium leading-none md:text-[12px]',
        inverse ? 'border-canvas/40 text-canvas' : 'border-hairline text-charcoal',
        className,
      )}
    >
      {CATEGORY_LABEL[category]}
    </span>
  );
}

/** "에디터 픽" / "인기" — sits over imagery, top-left, per badge-promo. */
export function PromoBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-pill border border-hairline bg-canvas px-3 py-1 text-[11px] font-medium leading-none text-ink">
      {label}
    </span>
  );
}
