import { ARTICLES, FIXTURES, MOST_READ_IDS, TRENDING_KEYWORDS } from '@/data/content';
import { ArticleRank } from '@/components/sections/ArticleItems';
import { AdRail, AdSidebar } from '@/components/ads/AdUnits';

const byId = new Map(ARTICLES.map((a) => [a.id, a]));

function WidgetHead({ title, latin }: { title: string; latin: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b-2 border-ink pb-2.5">
      <h2 className="t-heading-md text-ink">{title}</h2>
      <span className="font-display text-[12px] uppercase tracking-[0.14em] text-stone">
        {latin}
      </span>
    </div>
  );
}

/**
 * Right rail. Sticky on desktop so the sponsor box and the ranking stay in
 * view through the length of the feed; plain stacked blocks below lg.
 */
export function Sidebar() {
  const mostRead = MOST_READ_IDS.map((id) => byId.get(id)).filter(
    (a): a is NonNullable<typeof a> => Boolean(a),
  );

  return (
    <aside className="space-y-8 lg:sticky lg:top-[124px] lg:space-y-9 lg:self-start">
      <section>
        <WidgetHead title="지금 많이 찾는" latin="TRENDING" />
        <div className="mt-3.5 flex flex-wrap gap-2">
          {TRENDING_KEYWORDS.map((keyword) => (
            <a
              key={keyword}
              href={`#search-${encodeURIComponent(keyword)}`}
              className="rounded-pill bg-cloud px-3 py-1.5 text-[13px] font-medium text-charcoal transition-colors duration-200 hover:bg-ink hover:text-canvas"
            >
              {keyword}
            </a>
          ))}
        </div>
      </section>

      <AdSidebar />

      <section>
        <WidgetHead title="많이 본 콘텐츠" latin="MOST READ" />
        <div className="mt-1">
          {mostRead.map((article, i) => (
            <ArticleRank key={article.id} article={article} rank={i + 1} />
          ))}
        </div>
      </section>

      <section>
        <WidgetHead title="이번 주 대회 일정" latin="FIXTURES" />
        <ul className="mt-1">
          {FIXTURES.map((fixture) => (
            <li
              key={`${fixture.date}-${fixture.match}`}
              className="border-b border-hairline-soft py-3 last:border-b-0"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] font-medium tracking-[0.08em] text-mute">
                  {fixture.round}
                </span>
                <span className="shrink-0 text-[12px] font-medium tabular-nums text-ink">
                  {fixture.date}
                </span>
              </div>
              <p className="mt-1 text-[14px] font-medium leading-[1.45] text-ink">
                {fixture.match}
              </p>
              <p className="mt-0.5 text-[12px] text-mute">{fixture.venue}</p>
            </li>
          ))}
        </ul>
      </section>

      <AdRail />
    </aside>
  );
}
