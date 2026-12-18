import type { SectionProps } from '@/lib/types';
import SectionShell from '../SectionShell';
import Reveal from '../Reveal';

export default function Custom({ section }: SectionProps<'custom'>) {
  const { lead, entries } = section.content;

  return (
    <SectionShell id={section.id} title={section.title} description={section.description}>
      {lead && (
        <Reveal>
          <p className="max-w-3xl leading-relaxed text-muted">{lead}</p>
        </Reveal>
      )}

      {entries && entries.length > 0 && (
        <div className={lead ? 'mt-8' : ''}>
          {entries.map((entry, i) => {
            const body = (
              <>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="min-w-0 break-words font-display text-xl font-semibold text-ink">
                    {entry.title}
                  </h3>
                  {entry.meta && (
                    <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
                      {entry.meta}
                    </span>
                  )}
                </div>
                {entry.description && (
                  <p className="mt-1 break-words text-sm leading-relaxed text-muted">
                    {entry.description}
                  </p>
                )}
                {entry.bullets && entry.bullets.length > 0 && (
                  <ul className="mt-2 space-y-1.5">
                    {entry.bullets.map((b) => (
                      <li key={b} className="flex gap-3 text-sm leading-relaxed text-muted">
                        <span aria-hidden="true" className="flex-none text-accent">
                          —
                        </span>
                        <span className="min-w-0 break-words">{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            );
            return (
              <Reveal key={entry.title} delay={Math.min(i, 3) * 0.04}>
                <div className="border-b border-border py-5">
                  {entry.href ? (
                    <a href={entry.href} target="_blank" rel="noreferrer" className="block">
                      {body}
                    </a>
                  ) : (
                    body
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      )}
    </SectionShell>
  );
}
