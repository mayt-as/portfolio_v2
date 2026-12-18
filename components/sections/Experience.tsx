import Image from 'next/image';
import type { SectionProps } from '@/lib/types';
import { asset } from '@/lib/utils';
import SectionShell from '../SectionShell';
import Reveal from '../Reveal';

/** Experience as a service log: date rail, ruled entries, index-line skills. */
export default function Experience({ section }: SectionProps<'experience'>) {
  return (
    <SectionShell id={section.id} title={section.title} description={section.description}>
      <div className="space-y-14">
        {section.content.items.map((company, i) => (
          <Reveal key={company.company} delay={Math.min(i, 2) * 0.04}>
            <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3 border-b-2 border-ink pb-4">
              <div className="flex min-w-0 items-center gap-4">
                {company.logo && (
                  <Image
                    src={asset(company.logo)}
                    alt={company.company}
                    width={44}
                    height={44}
                    className="h-11 w-11 flex-none border border-ink bg-surface object-contain p-1.5 grayscale"
                  />
                )}
                <div className="min-w-0">
                  <h3 className="break-words font-display text-2xl font-semibold text-ink">
                    {company.href ? (
                      <a href={company.href} target="_blank" rel="noreferrer" className="link-underline">
                        {company.company}
                      </a>
                    ) : (
                      company.company
                    )}
                  </h3>
                  {company.location && (
                    <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted">
                      {company.location}
                    </p>
                  )}
                </div>
              </div>
              {company.period && (
                <span className="flex-none font-mono text-xs uppercase tracking-[0.15em] text-muted">
                  {company.period}
                </span>
              )}
            </div>

            <div>
              {company.roles.map((role) => (
                <div
                  key={role.title + role.period}
                  className="grid gap-x-8 gap-y-3 border-b border-border py-6 md:grid-cols-[10rem_1fr]"
                >
                  <div className="font-mono text-xs uppercase leading-relaxed tracking-[0.12em] text-muted">
                    <p className="text-accent">{role.period}</p>
                    {role.type && <p className="mt-1">{role.type}</p>}
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-lg font-semibold text-ink">{role.title}</h4>
                    {role.highlights && role.highlights.length > 0 && (
                      <ul className="mt-3 space-y-2.5">
                        {role.highlights.map((h) => (
                          <li key={h} className="flex gap-3 text-sm leading-relaxed text-muted">
                            <span aria-hidden="true" className="flex-none text-accent">
                              —
                            </span>
                            <span className="min-w-0 break-words">{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {role.skills && role.skills.length > 0 && (
                      <p className="mt-4 break-words font-mono text-xs leading-relaxed text-muted">
                        <span className="uppercase tracking-[0.2em] text-ink">Index — </span>
                        {role.skills.join(' · ')}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
