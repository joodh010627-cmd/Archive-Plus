import type { Article } from '@/data/content';
import { cn } from '@/lib/cn';
import { EditorialArt } from '@/components/graphics/EditorialArt';
import { CategoryTag, PromoBadge } from '@/components/ui/Tag';
import { ArrowRight, Clock } from '@/components/graphics/Icons';

/** Cards have zero radius and zero shadow — the artwork is the card. */

function Meta({ article }: { article: Article }) {
  return (
    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] text-mute md:text-[13px]">
      <span className="tabular-nums">{article.date}</span>
      <span aria-hidden className="text-hairline">
        ·
      </span>
      <span className="inline-flex items-center gap-1">
        <Clock className="h-3.5 w-3.5" />
        {article.readMinutes}분
      </span>
      <span aria-hidden className="text-hairline">
        ·
      </span>
      <span className="tabular-nums">{article.views.toLocaleString('ko-KR')} 조회</span>
    </div>
  );
}

/** Compact feed row: square-ish thumbnail left, metadata right. */
export function ArticleRow({ article }: { article: Article }) {
  return (
    <article>
      <a
        href={`#${article.id}`}
        className="group flex items-start gap-3.5 py-4 md:gap-5 md:py-5"
      >
        <div className="relative aspect-[4/3] w-[104px] shrink-0 overflow-hidden bg-cloud sm:w-[132px] md:w-[176px] lg:w-[196px]">
          <div className="absolute inset-0 transition-transform duration-[900ms] ease-smooth group-hover:scale-[1.06]">
            <EditorialArt scene={article.scene} tone={article.tone} />
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <CategoryTag category={article.category} />
            {article.badge && <PromoBadge label={article.badge} />}
          </div>

          <h3 className="mt-2 t-body-strong clamp-2 text-ink decoration-1 underline-offset-4 group-hover:underline md:text-[18px] md:leading-[1.4]">
            {article.title}
          </h3>

          <p className="mt-1.5 hidden clamp-2 text-[13.5px] leading-[1.6] text-mute sm:block md:text-[14.5px]">
            {article.excerpt}
          </p>

          <div className="mt-2 md:mt-2.5">
            <Meta article={article} />
          </div>
        </div>
      </a>
    </article>
  );
}

/** Lead item of the feed — wide crop, larger type, no competing badge. */
export function ArticleFeature({ article }: { article: Article }) {
  return (
    <article>
      <a href={`#${article.id}`} className="group block md:flex md:items-center md:gap-7">
        <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-cloud md:aspect-[4/3] md:w-[46%]">
          <div className="absolute inset-0 transition-transform duration-[900ms] ease-smooth group-hover:scale-[1.05]">
            <EditorialArt scene={article.scene} tone={article.tone} />
          </div>
          {article.badge && (
            <div className="absolute left-3 top-3">
              <PromoBadge label={article.badge} />
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1 pt-4 md:pt-0">
          <CategoryTag category={article.category} />

          <h3 className="mt-2.5 t-heading-lg clamp-3 text-ink decoration-1 underline-offset-4 group-hover:underline">
            {article.title}
          </h3>

          <p className="mt-2.5 clamp-3 text-[14px] leading-[1.7] text-mute md:text-[15px]">
            {article.excerpt}
          </p>

          <div className="mt-3.5">
            <Meta article={article} />
          </div>

          <span className="mt-4 hidden items-center gap-1.5 text-[14px] font-medium text-ink md:inline-flex">
            기사 읽기
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </a>
    </article>
  );
}

/** Numbered rail item for 많이 본 콘텐츠 — rank replaces the thumbnail. */
export function ArticleRank({ article, rank }: { article: Article; rank: number }) {
  return (
    <a
      href={`#${article.id}`}
      className="group flex items-start gap-3 border-b border-hairline-soft py-3.5 last:border-b-0"
    >
      <span
        className={cn(
          'w-5 shrink-0 font-display text-[20px] leading-[1.1] tabular-nums',
          rank <= 3 ? 'text-ink' : 'text-stone',
        )}
      >
        {rank}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block clamp-2 text-[14px] font-medium leading-[1.5] text-ink decoration-1 underline-offset-4 group-hover:underline">
          {article.title}
        </span>
        <span className="mt-1 block text-[12px] text-mute">
          {article.date} · {article.views.toLocaleString('ko-KR')} 조회
        </span>
      </span>
    </a>
  );
}
