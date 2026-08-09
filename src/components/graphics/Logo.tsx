import { cn } from '@/lib/cn';
import { SITE } from '@/data/content';

/**
 * Wordmark. Monochrome by design-system rule — the only weight contrast is
 * light "Growth" against medium "Field", with the Archive+ plus set as a
 * superscript so the network affiliation is legible in the mark itself.
 */
export function Logo({ inverse = false, className }: { inverse?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex select-none items-start text-[19px] leading-none tracking-[-0.03em] md:text-[22px]',
        inverse ? 'text-canvas' : 'text-ink',
        className,
      )}
    >
      <span className="font-light">{SITE.nameLead}</span>
      <span className="font-bold">{SITE.nameTail}</span>
      <span
        className={cn(
          'ml-[3px] mt-[1px] text-[11px] font-bold md:text-[13px]',
          inverse ? 'text-canvas/70' : 'text-mute',
        )}
        aria-hidden
      >
        +
      </span>
    </span>
  );
}

/** The "AD" marker. Every sponsor surface carries one — never implied. */
export function AdChip({ inverse = false }: { inverse?: boolean }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-pill border px-2.5 py-[3px] text-[10px] font-medium leading-none tracking-[0.16em]',
        inverse ? 'border-canvas/35 text-canvas/75' : 'border-hairline text-mute',
      )}
    >
      AD
    </span>
  );
}
