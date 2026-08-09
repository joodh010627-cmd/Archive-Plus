import { ARTICLES, CATEGORIES, type ArtScene, type ArtTone, type CategoryId } from '@/data/content';
import { EditorialArt } from '@/components/graphics/EditorialArt';
import { SectionHead } from '@/components/ui/SectionHead';
import type { FeedFilter } from '@/components/layout/Header';

/** Art assignment per category — fixed so a category always looks like itself. */
const ART: Record<CategoryId, { scene: ArtScene; tone: ArtTone }> = {
  news: { scene: 'floodlight', tone: 'slate' },
  training: { scene: 'grid', tone: 'ink' },
  health: { scene: 'circle', tone: 'teal' },
  parents: { scene: 'turf', tone: 'plum' },
  league: { scene: 'net', tone: 'ink' },
  library: { scene: 'grid', tone: 'slate' },
};

/**
 * 4:5 portrait rail with a peek-next-card overflow on mobile, per the
 * responsive spec. Each tile is a filter shortcut into the feed above.
 */
export function CategoryRail({ onSelect }: { onSelect: (next: FeedFilter) => void }) {
  return (
    <section className="shell">
      <SectionHead title="카테고리별로 보기" latin="Browse by Field" />

      <div className="no-scrollbar -mx-5 mt-5 flex snap-x snap-mandatory gap-2 overflow-x-auto px-5 md:mx-0 md:mt-6 md:px-0">
        {CATEGORIES.map((category) => {
          const art = ART[category.id];
          const count = ARTICLES.filter((a) => a.category === category.id).length;

          return (
            <button
              key={category.id}
              type="button"
              onClick={() => onSelect(category.id)}
              className="group relative aspect-[4/5] w-[63%] shrink-0 snap-start overflow-hidden bg-ink text-left sm:w-[42%] md:w-[31%] lg:w-[calc((100%-5*8px)/6)]"
            >
              <div className="absolute inset-0 transition-transform duration-[1200ms] ease-smooth group-hover:scale-[1.07]">
                <EditorialArt scene={art.scene} tone={art.tone} />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent" />

              <div className="absolute inset-0 flex flex-col p-4">
                <div className="flex items-start justify-between gap-2">
                  <span className="font-display text-[15px] uppercase leading-none tracking-[0.12em] text-canvas/70">
                    {category.latin}
                  </span>
                  <span className="text-[11px] font-medium tabular-nums text-canvas/55">
                    {count}
                  </span>
                </div>

                <div className="mt-auto">
                  <p className="t-heading-md text-canvas">{category.label}</p>
                  <p className="mt-1 hidden text-[12.5px] leading-[1.55] text-canvas/60 sm:block">
                    {category.blurb}
                  </p>
                  <span className="btn-on-image mt-3.5 !px-4 !py-2 !text-[13px]">보기</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
