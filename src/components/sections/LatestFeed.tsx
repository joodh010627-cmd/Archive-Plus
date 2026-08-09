import { useMemo, useState } from 'react';
import { ARTICLES, CATEGORIES, CATEGORY_LABEL } from '@/data/content';
import { cn } from '@/lib/cn';
import { SectionHead } from '@/components/ui/SectionHead';
import { ArticleFeature, ArticleRow } from '@/components/sections/ArticleItems';
import { ChevronDown } from '@/components/graphics/Icons';
import type { FeedFilter } from '@/components/layout/Header';

const PAGE = 6;

interface LatestFeedProps {
  filter: FeedFilter;
  onFilterChange: (next: FeedFilter) => void;
}

/**
 * The feed the category strip drives. Filtering happens here rather than at
 * the route level because this build is a single page — the header tab and the
 * inline chips are two controls over the same piece of state.
 */
export function LatestFeed({ filter, onFilterChange }: LatestFeedProps) {
  const [expanded, setExpanded] = useState(false);

  const matches = useMemo(
    () => (filter === 'all' ? ARTICLES : ARTICLES.filter((a) => a.category === filter)),
    [filter],
  );

  const [lead, ...rest] = matches;
  const visible = expanded ? rest : rest.slice(0, PAGE);
  const hidden = rest.length - visible.length;

  const heading = filter === 'all' ? '최신 기사' : CATEGORY_LABEL[filter];

  return (
    <section id="latest" className="scroll-mt-[112px] md:scroll-mt-[124px]">
      <SectionHead
        title={heading}
        latin={filter === 'all' ? 'LATEST' : CATEGORIES.find((c) => c.id === filter)?.latin}
        moreLabel={`전체 ${matches.length}건`}
        moreHref="#latest"
      />

      {/* Inline chips mirror the header tabs — same state, closer to the list. */}
      <div className="no-scrollbar -mx-5 mt-4 flex gap-2 overflow-x-auto px-5 md:mx-0 md:mt-5 md:px-0">
        <button
          type="button"
          onClick={() => onFilterChange('all')}
          className={cn('chip', filter === 'all' && 'chip-active')}
        >
          전체
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => onFilterChange(c.id)}
            className={cn('chip', filter === c.id && 'chip-active')}
          >
            {c.label}
          </button>
        ))}
      </div>

      {lead && (
        <div className="mt-6 border-b border-hairline pb-6 md:mt-7 md:pb-7">
          <ArticleFeature article={lead} />
        </div>
      )}

      <div className="divide-y divide-hairline-soft">
        {visible.map((article) => (
          <ArticleRow key={article.id} article={article} />
        ))}
      </div>

      {hidden > 0 && (
        <div className="hairline-top pt-6">
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="btn-secondary w-full"
          >
            기사 {hidden}건 더 보기
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>
      )}
    </section>
  );
}
