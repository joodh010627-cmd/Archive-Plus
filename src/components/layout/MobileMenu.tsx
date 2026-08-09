import { cn } from '@/lib/cn';
import { CATEGORIES, SIBLING_CHANNELS, SITE } from '@/data/content';
import { Logo } from '@/components/graphics/Logo';
import { ArrowUpRight, ChevronRight, Close, Search } from '@/components/graphics/Icons';
import { useLockBody } from '@/hooks/useLockBody';
import type { FeedFilter } from '@/components/layout/Header';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  onSelect: (next: FeedFilter) => void;
}

/** Full-height drawer sliding in from the left, per the responsive spec. */
export function MobileMenu({ open, onClose, onSelect }: MobileMenuProps) {
  useLockBody(open);

  if (!open) return null;

  /* App handles the scroll once the narrowed feed has committed. */
  const pick = (id: FeedFilter) => {
    onClose();
    onSelect(id);
  };

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      <button
        type="button"
        onClick={onClose}
        aria-label="메뉴 닫기"
        className="absolute inset-0 animate-fade-in bg-ink/45"
      />

      <div className="absolute inset-y-0 left-0 flex w-[86%] max-w-[360px] animate-drawer-in flex-col bg-canvas">
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-hairline-soft px-5">
          <Logo />
          <button type="button" onClick={onClose} className="btn-icon -mr-2" aria-label="메뉴 닫기">
            <Close className="h-[22px] w-[22px]" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <div className="px-5 pt-5">
            <label className="flex h-11 items-center gap-2 rounded-field bg-cloud px-4">
              <Search className="h-4 w-4 shrink-0 text-mute" />
              <input
                type="search"
                placeholder={SITE.searchPlaceholder}
                className="min-w-0 flex-1 bg-transparent text-[14px] outline-none placeholder:text-mute"
                aria-label="콘텐츠 검색"
              />
            </label>
          </div>

          <nav className="mt-2 px-5" aria-label="카테고리">
            <button
              type="button"
              onClick={() => pick('all')}
              className="flex w-full items-center justify-between border-b border-hairline-soft py-4 text-left"
            >
              <span className="t-body-strong text-ink">전체 콘텐츠</span>
              <ChevronRight className="h-4 w-4 text-stone" />
            </button>

            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => pick(c.id)}
                className="flex w-full items-center justify-between gap-3 border-b border-hairline-soft py-4 text-left"
              >
                <span className="min-w-0">
                  <span className="flex items-baseline gap-2">
                    <span className="t-body-strong text-ink">{c.label}</span>
                    <span className="font-display text-[12px] uppercase tracking-[0.12em] text-stone">
                      {c.latin}
                    </span>
                  </span>
                  <span className="mt-0.5 block truncate text-[13px] text-mute">{c.blurb}</span>
                </span>
                <ChevronRight className="h-4 w-4 shrink-0 text-stone" />
              </button>
            ))}
          </nav>

          <div className="px-5 pt-6">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-stone">
              Archive+ Network
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {SIBLING_CHANNELS.map((ch) => (
                <span
                  key={ch.name}
                  className={cn(
                    'rounded-pill border px-3 py-1.5 text-[12px] font-medium',
                    ch.current
                      ? 'border-ink bg-ink text-canvas'
                      : 'border-hairline text-mute',
                  )}
                >
                  {ch.name}
                </span>
              ))}
            </div>
          </div>

          <div className="px-5 py-6">
            {SITE.utility.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={onClose}
                className="block py-2 text-[14px] font-medium text-mute"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div className="shrink-0 border-t border-hairline p-5">
          <a href={SITE.backlink.href} className="btn-secondary w-full">
            {SITE.backlink.label}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
