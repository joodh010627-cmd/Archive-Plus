import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { Header, type FeedFilter } from '@/components/layout/Header';
import { MobileMenu } from '@/components/layout/MobileMenu';
import { Footer } from '@/components/layout/Footer';
import { AdHero, AdInline } from '@/components/ads/AdUnits';
import { LatestFeed } from '@/components/sections/LatestFeed';
import { Sidebar } from '@/components/sections/Sidebar';
import { LeadStory } from '@/components/sections/LeadStory';
import { CategoryRail } from '@/components/sections/CategoryRail';
import { CommunityLibrary } from '@/components/sections/CommunityLibrary';
import { Newsletter } from '@/components/sections/Newsletter';

/**
 * GROWTH FIELD — the 유소년 스포츠 vertical of Archive+.
 *
 * One page, one piece of shared state: which category the feed is showing.
 * The header strip, the inline chips and the category rail are three controls
 * over that same value, which is why it lives up here.
 *
 * Section order follows the reference layout: sponsor masthead first, the feed
 * immediately after, and the second sponsor banner breaking the feed — so both
 * paid slots land above the point where a visitor typically stops scrolling.
 */
export function App() {
  const [filter, setFilter] = useState<FeedFilter>('all');
  const [menuOpen, setMenuOpen] = useState(false);
  const jumpPending = useRef(false);

  /**
   * Controls outside the feed (header strip, drawer, category rail) also scroll
   * to it. The scroll has to wait for the commit: narrowing the filter shortens
   * the document, so measuring before React re-renders lands in the wrong place
   * — or gets clamped away entirely when the page shrinks under the old offset.
   */
  const jumpToFeed = useCallback((next: FeedFilter) => {
    jumpPending.current = true;
    setFilter(next);
  }, []);

  useLayoutEffect(() => {
    if (!jumpPending.current) return;
    jumpPending.current = false;
    document.getElementById('latest')?.scrollIntoView({ block: 'start' });
  }, [filter]);

  return (
    <div id="top" className="min-h-screen bg-canvas">
      <Header active={filter} onSelect={jumpToFeed} onOpenMenu={() => setMenuOpen(true)} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} onSelect={jumpToFeed} />

      <main>
        <AdHero />

        {/*
          `minmax(0,…)` on the single-column track too, not just at lg: grid
          items default to `min-width: auto`, so the column floors at the
          widest child's min-content. The feed's full-bleed `-mx-5` chip
          scroller measures 365px there, which pushed the track 30px past the
          335px shell and clipped every row's right edge on phones.
        */}
        <div className="shell mt-10 grid grid-cols-[minmax(0,1fr)] gap-10 md:mt-14 lg:grid-cols-[minmax(0,1fr)_324px] lg:gap-14 xl:gap-16">
          <LatestFeed filter={filter} onFilterChange={setFilter} />
          <Sidebar />
        </div>

        <div className="mt-12 md:mt-16">
          <AdInline />
        </div>

        <div className="mt-12 md:mt-20">
          <LeadStory />
        </div>

        <div className="mt-12 md:mt-20">
          <CategoryRail onSelect={jumpToFeed} />
        </div>

        <div className="mt-14 md:mt-20">
          <CommunityLibrary />
        </div>

        <div className="mt-14 md:mt-20">
          <Newsletter />
        </div>
      </main>

      <Footer />
    </div>
  );
}
