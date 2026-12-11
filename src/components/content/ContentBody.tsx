import type { ContentSection, PageContent } from '@/types/content';
import {CircleCheckBig, CircleHelp, Info, Sparkles} from 'lucide-react';

function SectionBlock({ section }: { section: ContentSection }) {
  const Heading = section.level === 3 ? 'h3' : 'h2';
  return (
    <section
      id={section.id}
      className={
        section.level === 3
          ? 'mt-8 scroll-mt-28'
          : 'mt-12 scroll-mt-28 border-t border-border-warm pt-10 first:mt-0 first:border-0 first:pt-0'
      }
    >
      <Heading
        className={
          section.level === 3
            ? 'font-display text-center text-2xl font-semibold text-teal-deep sm:text-left'
            : 'font-display text-center text-3xl font-semibold text-teal-deep sm:text-left sm:text-[2rem]'
        }
      >
        {section.heading}
      </Heading>

      {section.lead && (
        <p className="mt-3 text-center text-base leading-relaxed text-teal-deep/90 sm:text-left sm:text-lg">
          {section.lead}
        </p>
      )}

      {section.answer && (
        <div className="mt-5 rounded-2xl border border-copper/25 bg-oat/70 p-5">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-copper">
            <CircleHelp className="h-3.5 w-3.5" aria-hidden="true" />
            {section.answer.q}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink/90 sm:text-base">
            {section.answer.a}
          </p>
        </div>
      )}

      {section.paragraphs?.map((paragraph, index) => (
        <p
          key={index}
          className="mt-4 text-[15px] leading-[1.75] text-slate-sage sm:text-base sm:leading-[1.8]"
        >
          {paragraph}
        </p>
      ))}

      {section.bullets && (
        <div className="mt-5 rounded-2xl border border-border-warm bg-white p-5">
          {section.bullets.title && (
            <p className="text-sm font-semibold text-teal-deep">
              {section.bullets.title}
            </p>
          )}
          <ul className="mt-3 space-y-2.5">
            {section.bullets.items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-[15px] leading-relaxed text-slate-sage"
              >
                <CircleCheckBig
                  className="mt-1 h-4 w-4 shrink-0 text-copper"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {section.steps && (
        <ol className="mt-5 space-y-4">
          {section.steps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-2xl border border-border-warm bg-white p-5"
            >
              <p className="flex items-center gap-2.5 text-sm font-semibold text-teal-deep">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-oat text-xs font-bold text-copper">
                  {index + 1}
                </span>
                {step.title}
              </p>
              <p className="mt-2 pl-8.5 text-[15px] leading-relaxed text-slate-sage">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      )}

      {section.table && (
        <div className="mt-5 overflow-x-auto rounded-2xl border border-border-warm">
          <table className="w-full border-collapse text-left text-sm">
            {section.table.caption && (
              <caption className="border-b border-border-warm bg-oat/60 px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.12em] text-teal-deep">
                {section.table.caption}
              </caption>
            )}
            <thead>
              <tr className="bg-teal-deep text-alabaster">
                {section.table.headers.map((header) => (
                  <th
                    key={header}
                    scope="col"
                    className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.08em]"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className={rowIndex % 2 === 0 ? 'bg-white' : 'bg-alabaster/70'}
                >
                  {row.map((cell, cellIndex) => (
                    <td
                      key={cellIndex}
                      className="border-t border-border-warm px-4 py-3 align-top text-[13.5px] leading-relaxed text-slate-sage"
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {section.callout && (
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-border-warm bg-alabaster p-5">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-copper" aria-hidden="true" />
          <div>
            <p className="text-sm font-semibold text-teal-deep">
              {section.callout.title}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-slate-sage">
              {section.callout.text}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

export function QuickAnswer({ text }: { text: string }) {
  return (
    <div className="editorial-shadow rounded-2xl border border-copper/25 border-l-4 border-l-copper bg-white p-5 sm:p-6">
      <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-copper">
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        Quick answer
      </p>
      <p className="mt-2 text-[15px] leading-relaxed text-ink/90 sm:text-base">
        {text}
      </p>
    </div>
  );
}

export function KeyTakeaways({ items }: { items: string[] }) {
  return (
    <div className="editorial-shadow rounded-2xl border border-border-warm bg-white p-6">
      <h2 className="font-display text-center text-2xl font-semibold text-teal-deep sm:text-left">
        Key takeaways
      </h2>
      <ul className="mt-4 space-y-2.5">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-sage sm:text-[15px]"
          >
            <CircleCheckBig
              className="mt-1 h-4 w-4 shrink-0 text-copper"
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ContentBody({ content }: { content: PageContent }) {
  return (
    <article className="mx-auto max-w-3xl">
      {content.sections.map((section) => (
        <SectionBlock key={section.id} section={section} />
      ))}
    </article>
  );
}
