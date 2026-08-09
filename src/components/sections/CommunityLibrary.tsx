import { DOWNLOADS, THREADS } from '@/data/content';
import { SectionHead } from '@/components/ui/SectionHead';
import { CategoryTag } from '@/components/ui/Tag';
import { ArrowRight, Check, Comment, Download } from '@/components/graphics/Icons';

/**
 * The two "community + utility" blocks sit side by side on desktop and stack
 * below lg. Both are list surfaces with hairline dividers — no cards, no
 * elevation, matching the rest of the page.
 */
export function CommunityLibrary() {
  return (
    <section className="shell grid gap-10 lg:grid-cols-2 lg:gap-14">
      {/* 학부모 Q&A */}
      <div>
        <SectionHead
          title="학부모 Q&A"
          latin="Community"
          moreLabel="커뮤니티 가기"
          moreHref="#community"
        />

        <ul className="mt-5 border-t border-hairline">
          {THREADS.map((thread) => (
            <li key={thread.id} className="border-b border-hairline-soft">
              <a href={`#${thread.id}`} className="group flex items-start gap-3 py-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <CategoryTag category={thread.category} />
                    {thread.solved && (
                      <span className="inline-flex items-center gap-1 rounded-pill bg-success/10 px-2.5 py-1 text-[11px] font-medium leading-none text-success">
                        <Check className="h-3 w-3" />
                        답변 채택
                      </span>
                    )}
                  </div>

                  <p className="mt-2 clamp-2 t-body-strong text-ink decoration-1 underline-offset-4 group-hover:underline">
                    {thread.title}
                  </p>

                  <p className="mt-1.5 flex flex-wrap items-center gap-x-2 text-[12.5px] text-mute">
                    <span>{thread.author}</span>
                    <span aria-hidden className="text-hairline">
                      ·
                    </span>
                    <span>{thread.agoLabel}</span>
                  </p>
                </div>

                <span className="flex shrink-0 items-center gap-1 pt-1 text-[13px] font-medium tabular-nums text-charcoal">
                  <Comment className="h-4 w-4 text-stone" />
                  {thread.replies}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <a href="#community" className="btn-secondary mt-6 w-full lg:w-auto">
          질문 남기기
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>

      {/* 자료실 */}
      <div>
        <SectionHead
          title="바로 쓰는 자료"
          latin="Library"
          moreLabel="자료실 전체"
          moreHref="#library"
        />

        <ul className="mt-5 border-t border-hairline">
          {DOWNLOADS.map((item) => (
            <li key={item.title} className="border-b border-hairline-soft">
              <a href="#library" className="group flex items-center gap-3.5 py-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-cloud font-display text-[13px] tracking-[0.06em] text-charcoal transition-colors duration-200 group-hover:bg-ink group-hover:text-canvas">
                  {item.format}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block truncate t-body-strong text-ink decoration-1 underline-offset-4 group-hover:underline">
                    {item.title}
                  </span>
                  <span className="mt-0.5 block truncate text-[12.5px] text-mute">
                    {item.meta}
                  </span>
                </span>

                <Download className="h-[18px] w-[18px] shrink-0 text-stone transition-colors duration-200 group-hover:text-ink" />
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-4 text-[12.5px] leading-[1.7] text-mute">
          모든 자료는 회원가입 없이 내려받을 수 있습니다. 출처를 밝히면 클럽 내부 배포도
          자유롭게 가능합니다.
        </p>
      </div>
    </section>
  );
}
