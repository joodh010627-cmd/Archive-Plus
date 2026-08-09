import { useState } from 'react';
import { cn } from '@/lib/cn';
import { CATEGORIES, SITE, type CategoryId } from '@/data/content';
import { Logo } from '@/components/graphics/Logo';
import { ArrowUpRight, Menu, Search } from '@/components/graphics/Icons';
import { useScrolled } from '@/hooks/useScrolled';

export type FeedFilter = CategoryId | 'all';

interface HeaderProps {
  active: FeedFilter;
  /** Narrows the feed and scrolls to it — see `jumpToFeed` in App. */
  onSelect: (next: FeedFilter) => void;
  onOpenMenu: () => void;
}

/**
 * Two stacked rows, both sticky: the brand row (logo · search · menu) and the
 * category strip. The strip doubles as the feed filter — tapping a category
 * scrolls to 최신 기사 and narrows it, so the nav is not decorative.
 */
export function Header({ active, onSelect, onOpenMenu }: HeaderProps) {
  const scrolled = useScrolled();
  const [query, setQuery] = useState('');

  return (
    <>
      {/* Utility strip — desktop only; mobile keeps the two-row chrome tight. */}
      <div className="hidden bg-cloud md:block">
        <div className="shell flex h-9 items-center justify-between">
          <a
            href={SITE.backlink.href}
            className="group inline-flex items-center gap-1 text-[12px] font-medium text-mute transition-colors hover:text-ink"
          >
            {SITE.backlink.label}
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <nav className="flex items-center gap-4">
            {SITE.utility.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-[12px] font-medium text-mute transition-colors hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <header
        className={cn(
          'sticky top-0 z-40 bg-canvas transition-shadow duration-300',
          scrolled && 'shadow-inset-hairline',
        )}
      >
        {/* Brand row */}
        <div className="shell flex h-14 items-center gap-3 md:h-16 md:gap-6">
          <a href="#top" className="shrink-0" aria-label={`${SITE.name} 홈`}>
            <Logo />
          </a>

          <span
            className="hidden shrink-0 rounded-pill bg-cloud px-2.5 py-1 text-[11px] font-medium leading-none text-mute lg:inline-flex"
            title="Archive+ 네트워크가 운영하는 유소년 스포츠 채널입니다"
          >
            {SITE.network}
          </span>

          {/* Search pill — full field on desktop, icon-only below md. */}
          <form
            className="ml-auto hidden min-w-0 flex-1 justify-end md:flex"
            onSubmit={(e) => e.preventDefault()}
            role="search"
          >
            <label className="group flex h-10 w-full max-w-[320px] items-center gap-2 rounded-field bg-cloud px-4 transition-colors focus-within:bg-canvas focus-within:ring-2 focus-within:ring-ink">
              <Search className="h-4 w-4 shrink-0 text-mute group-focus-within:text-ink" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={SITE.searchPlaceholder}
                className="min-w-0 flex-1 bg-transparent text-[14px] text-ink outline-none placeholder:text-mute"
                aria-label="콘텐츠 검색"
              />
            </label>
          </form>

          <div className="ml-auto flex items-center gap-0.5 md:ml-0">
            <button type="button" className="btn-icon md:hidden" aria-label="검색">
              <Search className="h-[22px] w-[22px]" />
            </button>
            <button
              type="button"
              onClick={onOpenMenu}
              className="btn-icon"
              aria-label="전체 메뉴 열기"
            >
              <Menu className="h-[22px] w-[22px]" />
            </button>
          </div>
        </div>

        {/* Category strip */}
        <nav
          aria-label="콘텐츠 카테고리"
          className="no-scrollbar overflow-x-auto border-t border-hairline-soft"
        >
          <div className="shell flex h-11 items-stretch gap-1 md:h-12 md:gap-2">
            <CategoryTab label="전체" active={active === 'all'} onClick={() => onSelect('all')} />
            {CATEGORIES.map((c) => (
              <CategoryTab
                key={c.id}
                label={c.label}
                active={active === c.id}
                onClick={() => onSelect(c.id)}
              />
            ))}
          </div>
        </nav>
      </header>
    </>
  );
}

/** Active section gets a 2px ink underline — no background fill. */
function CategoryTab({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? 'true' : undefined}
      className={cn(
        'relative shrink-0 whitespace-nowrap px-2.5 text-[13.5px] font-medium transition-colors duration-200 md:px-4 md:text-[15px]',
        active ? 'text-ink' : 'text-mute hover:text-charcoal',
      )}
    >
      {label}
      <span
        className={cn(
          'absolute inset-x-2.5 bottom-0 h-0.5 origin-left bg-ink transition-transform duration-300 ease-smooth md:inset-x-4',
          active ? 'scale-x-100' : 'scale-x-0',
        )}
      />
    </button>
  );
}
