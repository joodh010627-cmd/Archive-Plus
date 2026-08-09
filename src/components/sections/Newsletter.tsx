import { useState } from 'react';
import { NEWSLETTER } from '@/data/content';
import { ArrowRight, Check } from '@/components/graphics/Icons';

/** The one full-width ink block in the page's lower half. */
export function Newsletter() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  return (
    <section id="newsletter" className="bg-ink">
      <div className="shell grid gap-8 py-12 md:py-16 lg:grid-cols-[1fr_minmax(0,440px)] lg:items-center lg:gap-16 lg:py-20">
        <div>
          <p className="font-display text-[15px] uppercase leading-none tracking-[0.18em] text-canvas/55 md:text-[17px]">
            {NEWSLETTER.latin}
          </p>
          <h2 className="mt-3 t-heading-xl text-canvas">{NEWSLETTER.title}</h2>
          <p className="mt-3 max-w-[46ch] text-[14.5px] leading-[1.75] text-canvas/60 md:text-[15.5px]">
            {NEWSLETTER.sub}
          </p>
        </div>

        {done ? (
          <div className="flex items-center gap-3 border border-canvas/25 px-5 py-5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-success-bright text-ink">
              <Check className="h-5 w-5" />
            </span>
            <p className="text-[14.5px] leading-[1.6] text-canvas">
              구독 신청이 접수되었습니다.
              <span className="block text-canvas/55">첫 뉴스레터는 이번 주 목요일에 도착합니다.</span>
            </p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (email.trim()) setDone(true);
            }}
          >
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={NEWSLETTER.placeholder}
                aria-label={NEWSLETTER.placeholder}
                className="h-12 min-w-0 flex-1 rounded-field bg-canvas px-5 text-[15px] text-ink outline-none ring-canvas/40 transition-shadow placeholder:text-mute focus:ring-2"
              />
              <button type="submit" className="btn h-12 shrink-0 bg-canvas px-7 text-ink hover:bg-cloud">
                {NEWSLETTER.cta}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-[12.5px] text-canvas/45">{NEWSLETTER.note}</p>
          </form>
        )}
      </div>
    </section>
  );
}
