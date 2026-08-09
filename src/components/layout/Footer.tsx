import { cn } from '@/lib/cn';
import { FOOTER_COLUMNS, FOOTER_LEGAL, SIBLING_CHANNELS, SITE } from '@/data/content';
import { Logo } from '@/components/graphics/Logo';
import { ArrowUpRight } from '@/components/graphics/Icons';

/** White ground, one hairline top rule, four link columns, fine-print row. */
export function Footer() {
  return (
    <footer className="hairline-top bg-canvas">
      <div className="shell py-10 md:py-14">
        <div className="grid gap-9 lg:grid-cols-[minmax(0,300px)_1fr] lg:gap-16">
          <div>
            <Logo />
            <p className="mt-3 max-w-[34ch] text-[13.5px] leading-[1.75] text-mute">
              {SITE.description}
            </p>

            <a
              href={SITE.backlink.href}
              className="group mt-5 inline-flex items-center gap-1.5 border-b border-ink pb-1 text-[13.5px] font-medium text-ink"
            >
              {SITE.backlink.label}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <nav className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4" aria-label="사이트 안내">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <h3 className="t-body-strong text-ink">{column.title}</h3>
                <ul className="mt-3 space-y-2">
                  {column.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#footer"
                        className="text-[13.5px] text-mute transition-colors duration-200 hover:text-ink"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Network switcher — makes the "channel of a bigger archive" idea legible. */}
        <div className="mt-10 border-t border-hairline pt-6 md:mt-14">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-stone">
            Archive+ Network
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {SIBLING_CHANNELS.map((channel) => (
              <a
                key={channel.name}
                href="#network"
                aria-current={channel.current ? 'page' : undefined}
                className={cn(
                  'group inline-flex items-baseline gap-2 rounded-pill border px-3.5 py-2 transition-colors duration-200',
                  channel.current
                    ? 'border-ink bg-ink text-canvas'
                    : 'border-hairline text-charcoal hover:border-ink',
                )}
              >
                <span className="text-[13px] font-medium">{channel.name}</span>
                <span
                  className={cn(
                    'text-[11.5px]',
                    channel.current ? 'text-canvas/55' : 'text-mute',
                  )}
                >
                  {channel.field}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="hairline-top">
        <div className="shell flex flex-wrap items-center gap-x-4 gap-y-1 py-4">
          {FOOTER_LEGAL.map((item, i) => (
            <span key={item} className="t-utility text-mute">
              {i === 0 ? (
                item
              ) : (
                <a href="#legal" className="transition-colors hover:text-ink">
                  {item}
                </a>
              )}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
