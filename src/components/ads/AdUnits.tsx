import { ADS } from '@/data/content';
import { AdChip } from '@/components/graphics/Logo';
import { EditorialArt } from '@/components/graphics/EditorialArt';
import { ArrowRight, ArrowUpRight, Whistle } from '@/components/graphics/Icons';

/**
 * Every sponsor slot on the channel lives in this file so the inventory can be
 * read in one pass. All four are contractual placements — the club site trades
 * banner space for the build, so none of these should be quietly downgraded.
 *
 * Rules they all follow: an explicit "AD" chip, the sponsor named in plain
 * text, and visual separation from editorial (dark ground, or a hairline box).
 */

/** Slot 1 — masthead campaign tile. Full-bleed, one per page. */
export function AdHero() {
  const ad = ADS.hero;

  return (
    <section aria-label="광고" className="shell pt-4 md:pt-6">
      <a
        href={ad.href}
        className="group relative block overflow-hidden bg-ink"
        target="_blank"
        rel="noopener noreferrer"
      >
        <div className="relative aspect-[4/5] w-full sm:aspect-[16/9] lg:aspect-[21/8]">
          <div className="absolute inset-0 transition-transform duration-[1200ms] ease-smooth group-hover:scale-[1.04]">
            <EditorialArt scene="floodlight" tone="ink" />
          </div>
          {/* Burn-in ground so the display lockup keeps contrast on every crop. */}
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/25" />
          <div className="grain absolute inset-0" />

          <div className="absolute inset-0 flex flex-col p-5 md:p-8 lg:p-10">
            <div className="flex items-start justify-between">
              <AdChip inverse />
              <AdChip inverse />
            </div>

            <div className="mt-auto max-w-[42ch]">
              <p className="font-display text-[13px] uppercase leading-none tracking-[0.16em] text-canvas/55 md:text-[15px]">
                {ad.kicker}
              </p>

              <h2 className="mt-2.5 t-display text-canvas md:mt-3">
                {ad.latin[0]}
                <br />
                {ad.latin[1]}
              </h2>

              <p className="mt-3 whitespace-pre-line text-[15px] font-medium leading-[1.45] text-canvas md:mt-4 md:text-[20px]">
                {ad.headline}
              </p>

              <div className="mt-2.5 hidden md:block">
                {ad.lines.map((line) => (
                  <p key={line} className="text-[14px] leading-[1.65] text-canvas/60">
                    {line}
                  </p>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3 md:mt-7">
                <span className="btn-on-image">
                  {ad.cta}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
                <span className="text-[13px] font-medium tracking-[0.08em] text-canvas/70">
                  {ad.sponsor}
                </span>
              </div>
            </div>
          </div>
        </div>
      </a>
    </section>
  );
}

/** Slot 2 — mid-feed solution banner. The widest single sponsor surface. */
export function AdInline() {
  const ad = ADS.inline;

  return (
    <section aria-label="광고" className="shell">
      <a href={ad.href} className="group relative block overflow-hidden bg-ink">
        <div className="absolute inset-0 opacity-70 transition-transform duration-[1200ms] ease-smooth group-hover:scale-[1.05]">
          <EditorialArt scene="grid" tone="slate" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/50" />

        <div className="relative flex flex-col gap-5 p-5 md:flex-row md:items-center md:gap-8 md:p-8">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-avatar bg-canvas/10 text-canvas md:h-16 md:w-16">
            <Whistle className="h-7 w-7 md:h-8 md:w-8" />
          </span>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2.5">
              <AdChip inverse />
              <span className="truncate text-[11px] font-medium tracking-[0.14em] text-canvas/55">
                {ad.sponsor}
              </span>
            </div>

            <p className="mt-2.5 text-[13px] text-canvas/65 md:text-[14px]">{ad.eyebrow}</p>
            <p className="mt-1 flex flex-wrap items-baseline gap-x-3">
              <span className="font-display text-[30px] uppercase leading-none tracking-[0.01em] text-canvas md:text-[40px]">
                {ad.headlineLatin}
              </span>
              <span className="text-[17px] font-medium text-canvas md:text-[22px]">
                {ad.headline}
              </span>
            </p>
            <p className="mt-2 text-[13px] text-canvas/60 md:text-[14px]">{ad.sub}</p>
          </div>

          <span className="btn-on-image shrink-0 self-start md:self-auto">
            {ad.cta}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </a>
    </section>
  );
}

/** Slot 3 — sidebar box. Light ground so it reads as chrome, not editorial. */
export function AdSidebar() {
  const ad = ADS.sidebar;

  return (
    <a
      href={ad.href}
      aria-label="광고"
      className="group block border border-hairline bg-canvas transition-colors duration-300 hover:border-ink"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-cloud">
        <div className="absolute inset-0 transition-transform duration-[1200ms] ease-smooth group-hover:scale-[1.05]">
          <EditorialArt scene="trajectory" tone="cloud" />
        </div>
        <div className="absolute left-3 top-3">
          <AdChip />
        </div>
      </div>

      <div className="p-4">
        <p className="text-[11px] font-medium tracking-[0.14em] text-mute">{ad.sponsor}</p>
        <p className="mt-1.5 t-body-strong text-ink">{ad.headline}</p>
        <p className="mt-1 text-[13px] text-mute">{ad.sub}</p>
        <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-medium text-ink underline underline-offset-4">
          {ad.cta}
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </a>
  );
}

/** Slot 4 — compact partner rows. Local businesses, lowest-intensity slot. */
export function AdRail() {
  return (
    <div aria-label="광고" className="border border-hairline">
      <div className="flex items-center gap-2 border-b border-hairline bg-cloud px-4 py-2.5">
        <AdChip />
        <span className="text-[11px] font-medium tracking-[0.14em] text-mute">
          PARTNERS NEARBY
        </span>
      </div>

      {ADS.rail.map((ad) => (
        <a
          key={ad.sponsor}
          href={ad.href}
          className="group flex items-center gap-3 border-b border-hairline-soft px-4 py-3.5 last:border-b-0 hover:bg-cloud"
        >
          <span className="min-w-0 flex-1">
            <span className="block text-[11px] font-medium tracking-[0.1em] text-mute">
              {ad.sponsor}
            </span>
            <span className="mt-0.5 block truncate text-[14px] font-medium text-ink">
              {ad.headline}
            </span>
            <span className="mt-0.5 block truncate text-[12.5px] text-mute">{ad.sub}</span>
          </span>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-hairline text-mute transition-colors duration-200 group-hover:border-ink group-hover:bg-ink group-hover:text-canvas">
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </a>
      ))}
    </div>
  );
}
