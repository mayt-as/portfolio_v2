import Image from 'next/image';
import { site } from '@/content';
import type { Link, SectionProps } from '@/lib/types';
import { asset } from '@/lib/utils';
import Reveal from '../Reveal';

export default function Hero({ section }: SectionProps<'hero'>) {
  const { headline, intro, actions } = section.content;

  const resumeAction: Link | null = site.resume
    ? { label: 'Download resume', href: asset(site.resume), external: true }
    : null;
  const allActions = [...(actions ?? []), ...(resumeAction ? [resumeAction] : [])];

  const spec: [string, string][] = [
    ['Name', site.name],
    ['Role', site.role],
    ['Base', site.location ?? '—'],
    ['Current deployment', 'Visteon, Pune (hybrid)'],
    ['Focus', 'AI platforms, agents, retrieval'],
    ['Status', 'In production'],
  ];

  return (
    <section id={section.id} className="scroll-mt-24">
      <div className="mx-auto max-w-content px-6 pb-16 pt-32">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
            Field manual · Deployment record · Rev. Dec 2026 △
          </p>
        </Reveal>

        <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_22rem]">
          <div>
            <Reveal delay={0.05}>
              <h1 className="font-display text-5xl font-semibold leading-[1.02] text-ink sm:text-6xl lg:text-7xl">
                {headline ?? site.role}
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="dimension-line mt-8 max-w-md" aria-hidden="true" />
              <p className="mt-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted">
                Fig. 0 — the whole job, to scale: NTS
              </p>
            </Reveal>

            {intro?.map((paragraph, i) => (
              <Reveal key={paragraph} delay={0.15 + i * 0.05}>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{paragraph}</p>
              </Reveal>
            ))}

            {allActions.length > 0 && (
              <Reveal delay={0.25}>
                <div className="mt-10 flex flex-wrap gap-4">
                  {allActions.map((action, i) => (
                    <a
                      key={action.href}
                      href={action.href}
                      target={action.external ? '_blank' : undefined}
                      rel={action.external ? 'noreferrer' : undefined}
                      className={
                        i === 0
                          ? 'border-2 border-ink bg-ink px-5 py-2.5 font-mono text-sm uppercase tracking-wide text-bg transition-colors hover:bg-accent hover:border-accent'
                          : 'border-2 border-ink px-5 py-2.5 font-mono text-sm uppercase tracking-wide text-ink transition-colors hover:border-accent hover:text-accent'
                      }
                    >
                      {action.label}
                    </a>
                  ))}
                </div>
              </Reveal>
            )}
          </div>

          <Reveal delay={0.15}>
            <aside className="border-2 border-ink bg-surface">
              <div className="flex items-center justify-between border-b-2 border-ink px-5 py-3">
                <h2 className="font-mono text-xs uppercase tracking-[0.25em]">Spec sheet</h2>
                {site.avatar && (
                  <Image
                    src={asset(site.avatar)}
                    alt={site.name}
                    width={44}
                    height={44}
                    className="h-11 w-11 border border-ink object-cover grayscale"
                    priority
                  />
                )}
              </div>
              <dl>
                {spec.map(([label, value]) => (
                  <div
                    key={label}
                    className="grid grid-cols-[7.5rem_1fr] gap-3 border-b border-border px-5 py-3 last:border-b-0"
                  >
                    <dt className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted">
                      {label}
                    </dt>
                    <dd className="text-sm font-medium text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="border-t border-border px-5 py-3 font-mono text-[0.65rem] leading-relaxed text-muted">
                GENERAL NOTES: 1. ALL SYSTEMS SHOWN ARE IN PRODUCTION UNLESS MARKED OTHERWISE.
                2. FIGURES ARE AS EVIDENCED; NOTHING IS ROUNDED UP.
              </p>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
