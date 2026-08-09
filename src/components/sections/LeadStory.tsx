import { LEAD_STORY } from '@/data/content';
import { EditorialArt } from '@/components/graphics/EditorialArt';
import { ArrowRight, Clock } from '@/components/graphics/Icons';

/**
 * The channel's own campaign tile — the editorial counterweight to the
 * sponsor hero. Same lockup grammar (display burn-in + white pill at
 * bottom-left), but no AD chip, so the two never read as the same thing.
 */
export function LeadStory() {
  return (
    <section className="shell">
      <a href="#lead" className="group relative block overflow-hidden bg-ink">
        <div className="relative aspect-[4/5] w-full sm:aspect-[16/9] lg:aspect-[2/1]">
          <div className="absolute inset-0 transition-transform duration-[1400ms] ease-smooth group-hover:scale-[1.05]">
            <EditorialArt scene="turf" tone="teal" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-tr from-ink via-ink/70 to-transparent" />
          <div className="grain absolute inset-0" />

          <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-9 lg:p-12">
            <p className="font-display text-[13px] uppercase leading-none tracking-[0.18em] text-canvas/60 md:text-[15px]">
              {LEAD_STORY.eyebrow}
            </p>

            <h2 className="mt-3 t-display text-canvas">
              {LEAD_STORY.latinDisplay[0]}
              <br />
              {LEAD_STORY.latinDisplay[1]}
            </h2>

            <p className="mt-4 max-w-[34ch] text-[18px] font-medium leading-[1.35] text-canvas md:text-[26px]">
              {LEAD_STORY.title}
            </p>

            <p className="mt-3 hidden max-w-[52ch] text-[14.5px] leading-[1.75] text-canvas/65 md:block">
              {LEAD_STORY.excerpt}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 md:mt-8">
              <span className="btn-on-image">
                {LEAD_STORY.cta}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              <span className="inline-flex items-center gap-2 text-[13px] text-canvas/60">
                <span className="tabular-nums">{LEAD_STORY.date}</span>
                <span aria-hidden>·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {LEAD_STORY.readMinutes}분
                </span>
              </span>
            </div>
          </div>
        </div>
      </a>
    </section>
  );
}
