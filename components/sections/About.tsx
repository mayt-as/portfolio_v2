import type { SectionProps } from '@/lib/types';
import SectionShell from '../SectionShell';
import Reveal from '../Reveal';

/**
 * Overview — About merged into one sheet: general notes on the left,
 * an instrument panel of stamped figures on the right (Field Manual
 * record sheet + Engineering Drawing callouts, same language as the
 * deployment dossiers and service log).
 */
export default function About({ section }: SectionProps<'about'>) {
  const { paragraphs, stats } = section.content;

  return (
    <SectionShell id={section.id} title={section.title} description={section.description}>
      <div className="grid gap-10 lg:grid-cols-[1fr_24rem] lg:items-stretch">
        <div className="flex min-w-0 flex-col">
          <div className="flex flex-1 flex-col justify-between gap-5">
            {paragraphs.map((p, i) => (
              <Reveal key={p}>
                <div className="grid grid-cols-[2.25rem_1fr]">
                  <span
                    aria-hidden="true"
                    className={
                      'flex h-6 w-6 items-center justify-center rounded-full border border-ink font-mono text-[0.65rem] text-ink ' +
                      (i === 0 ? 'mt-1' : 'mt-0.5')
                    }
                  >
                    {i + 1}
                  </span>
                  <p className={i === 0 ? 'text-lg leading-relaxed text-ink' : 'leading-relaxed text-muted'}>
                    {p}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="dimension-line mt-8 max-w-md" aria-hidden="true" />
            <p className="mt-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted">
              Fig. 1A — general notes 1–{paragraphs.length} · Scale: NTS
            </p>
            <p className="mt-4 border-l-2 border-accent pl-4 font-mono text-xs leading-relaxed text-muted">
              MARGIN NOTE: CURRENT POSTING — VISTEON, PUNE (HYBRID). PRIOR POSTING — MAQ
              SOFTWARE, NOIDA. FULL RECORD IN THE SERVICE LOG, SHEET 03.
            </p>
          </Reveal>
        </div>

        {stats && stats.length > 0 && (
          <Reveal delay={0.15} className="h-full">
            <aside className="flex h-full flex-col border-2 border-ink bg-surface">
              <div className="flex items-center justify-between border-b-2 border-ink px-5 py-3">
                <h3 className="font-mono text-xs uppercase tracking-[0.25em]">Instrument panel</h3>
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-accent">
                  △ Rev. Dec 2026
                </p>
              </div>
              <dl className="grid flex-1 grid-cols-2 grid-rows-3">
                {stats.map((stat, i) => (
                  <div
                    key={stat.label}
                    className="relative flex flex-col justify-center border-b border-r border-border px-5 py-5 [&:nth-child(2n)]:border-r-0 [&:nth-last-child(-n+2)]:border-b-0"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full border border-border font-mono text-[0.6rem] text-muted"
                    >
                      {i + 1}
                    </span>
                    <dd className="font-display text-4xl font-semibold leading-none text-ink">
                      {stat.value}
                    </dd>
                    <dt className="mt-2 pr-4 font-mono text-[0.65rem] uppercase leading-relaxed tracking-[0.16em] text-muted">
                      {stat.label}
                    </dt>
                  </div>
                ))}
              </dl>
              <p className="border-t-2 border-ink px-5 py-3 font-mono text-[0.65rem] leading-relaxed text-muted">
                GENERAL NOTES: 1. FIGURES ARE AS EVIDENCED IN THE DOSSIERS AND SERVICE LOG.
                2. SCALE: NTS.
              </p>
            </aside>
          </Reveal>
        )}
      </div>
    </SectionShell>
  );
}
