import Image from 'next/image';
import type { SectionProps } from '@/lib/types';
import { asset } from '@/lib/utils';
import SectionShell from '../SectionShell';
import Reveal from '../Reveal';

/**
 * Experience as a service log, shown with the same visual language as the
 * deployment dossiers: each company is a stamped record sheet (S-01, S-02),
 * each role a numbered log entry with margin annotations, revision marks
 * and an index strip. Content is unchanged — presentation only.
 */
export default function Experience({ section }: SectionProps<'experience'>) {
  let entryNo = 0;

  return (
    <SectionShell id={section.id} title={section.title} description={section.description}>
      <div className="space-y-10">
        {section.content.items.map((company, i) => (
          <Reveal key={company.company} delay={Math.min(i, 2) * 0.04}>
            <article className="border-2 border-ink bg-surface">
              {/* Record-sheet header, dossier style */}
              <header className="border-b-2 border-ink px-4 py-4 sm:px-6">
                <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
                  <div className="flex min-w-0 items-center gap-4">
                    {company.logo && (
                      <Image
                        src={asset(company.logo)}
                        alt={company.company}
                        width={48}
                        height={48}
                        className="h-12 w-12 flex-none border border-ink bg-surface object-contain p-1.5 grayscale"
                      />
                    )}
                    <div className="min-w-0">
                      <h3 className="break-words font-display text-2xl font-semibold leading-tight text-ink">
                        <span className="mr-3 font-mono text-sm font-normal uppercase tracking-[0.2em] text-accent">
                          S-{String(i + 1).padStart(2, '0')}
                        </span>
                        {company.href ? (
                          <a
                            href={company.href}
                            target="_blank"
                            rel="noreferrer"
                            className="link-underline"
                          >
                            {company.company}
                          </a>
                        ) : (
                          company.company
                        )}
                      </h3>
                      {company.location && (
                        <p className="mt-1 font-mono text-xs uppercase tracking-[0.15em] text-muted">
                          Station — {company.location}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex-none text-right">
                    {company.period && (
                      <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted">
                        {company.period} △
                      </p>
                    )}
                    <p className="mt-1.5 inline-block border border-accent px-2 py-0.5 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-accent">
                      {i === 0 ? 'Current posting' : 'Prior posting'}
                    </p>
                  </div>
                </div>
                <div className="dimension-line mt-4" aria-hidden="true" />
                <p className="mt-2 flex flex-wrap justify-between gap-x-4 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted">
                  <span>
                    Fig. S-{String(i + 1).padStart(2, '0')} — service record
                  </span>
                  <span>Scale: NTS</span>
                </p>
              </header>

              {/* Numbered log entries */}
              <div>
                {company.roles.map((role, r) => {
                  entryNo += 1;
                  const entry = String(entryNo).padStart(2, '0');
                  return (
                    <div
                      key={role.title + role.period}
                      className={
                        'grid gap-x-8 gap-y-4 px-4 py-6 sm:px-6 md:grid-cols-[10rem_1fr]' +
                        (r > 0 ? ' border-t border-border' : '')
                      }
                    >
                      {/* Margin annotation rail */}
                      <div className="font-mono text-xs uppercase leading-relaxed tracking-[0.12em] text-muted">
                        <p className="flex items-center gap-2">
                          <span
                            aria-hidden="true"
                            className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-accent text-[0.65rem] text-accent"
                          >
                            {entryNo}
                          </span>
                          <span className="text-accent">Log {entry}</span>
                        </p>
                        <p className="mt-2.5 text-ink">{role.period}</p>
                        {role.type && <p className="mt-1">{role.type}</p>}
                        {role.highlights && role.highlights.length > 0 && (
                          <p className="mt-3 hidden border-t border-border pt-2.5 normal-case tracking-normal md:block">
                            Evidence: {role.highlights.length} log{' '}
                            {role.highlights.length === 1 ? 'line' : 'lines'}, as shipped.
                          </p>
                        )}
                      </div>

                      <div className="min-w-0">
                        <h4 className="break-words text-lg font-semibold leading-snug text-ink">
                          {role.title}
                          <span aria-hidden="true" className="ml-2 font-mono text-xs text-accent">
                            △
                          </span>
                        </h4>
                        {role.highlights && role.highlights.length > 0 && (
                          <ol className="mt-4 space-y-3">
                            {role.highlights.map((h, hIndex) => (
                              <li key={h} className="flex gap-3 text-sm leading-relaxed text-muted">
                                <span
                                  aria-hidden="true"
                                  className="mt-0.5 flex-none font-mono text-[0.65rem] leading-relaxed tracking-[0.1em] text-accent"
                                >
                                  {entry}.{hIndex + 1}
                                </span>
                                <span className="min-w-0 break-words">{h}</span>
                              </li>
                            ))}
                          </ol>
                        )}
                        {role.skills && role.skills.length > 0 && (
                          <p className="mt-5 break-words border-t border-border pt-4 font-mono text-xs leading-relaxed text-muted">
                            <span className="uppercase tracking-[0.2em] text-ink">Index — </span>
                            {role.skills.join(' · ')}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Sheet footer stamp */}
              <footer className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-t-2 border-ink px-4 py-3 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted sm:px-6">
                <span>
                  Sheet S-{String(i + 1).padStart(2, '0')} · {company.roles.length}{' '}
                  {company.roles.length === 1 ? 'entry' : 'entries'}
                </span>
                <span>Checked against evidence △</span>
              </footer>
            </article>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
