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

        <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_22rem] lg:items-stretch">
          <div className="flex min-w-0 flex-col">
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

            <Reveal delay={0.28} className="mt-10 hidden lg:flex lg:flex-1 lg:flex-col">
              <div className="flex flex-1 flex-col border-2 border-ink bg-surface">
                <div className="flex items-center justify-between border-b-2 border-ink px-5 py-3">
                  <p className="font-mono text-xs uppercase tracking-[0.25em]">
                    Current deployment
                  </p>
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-accent">
                    S-01 △ In production
                  </p>
                </div>
                <dl className="grid flex-1 divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                  {[
                    [
                      'Posting',
                      'AI Forward Deployed Engineer, Visteon — Pune (hybrid), since Sep 2025.',
                    ],
                    [
                      'Assignment',
                      'Enterprise AI gateway & agent harness: governed, auditable model access for engineering teams.',
                    ],
                    [
                      'Also on the bench',
                      'RFQ quoting ingestion, document intelligence, Hugging Face SSO/RBAC hardening.',
                    ],
                  ].map(([label, value]) => (
                    <div key={label} className="flex flex-col justify-center px-5 py-4">
                      <dt className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted">
                        {label}
                      </dt>
                      <dd className="mt-2 text-sm leading-relaxed text-ink">{value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-auto border-t border-border px-5 py-3 font-mono text-[0.65rem] uppercase leading-relaxed tracking-[0.18em] text-muted">
                  Evidence — dossiers D-01 to D-05, sheet 02 · Service log S-01, sheet 03
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.29} className="mt-8 hidden lg:block">
              <div className="dimension-line max-w-md" aria-hidden="true" />
              <p className="mt-3 border-l-2 border-accent pl-4 font-mono text-xs leading-relaxed text-muted">
                GENERAL NOTES: 1. ALL SYSTEMS SHOWN ARE IN PRODUCTION UNLESS MARKED
                OTHERWISE. 2. FIGURES ARE AS EVIDENCED IN THE DOSSIERS. 3. SCALE: NTS.
              </p>
            </Reveal>

          </div>

          <Reveal delay={0.15} className="h-full">
            <div className="flex h-full flex-col gap-6">
              {site.photo && (
                <figure className="border-2 border-ink bg-surface">
                  <div className="flex items-center justify-between border-b-2 border-ink px-5 py-3">
                    <p className="font-mono text-xs uppercase tracking-[0.25em]">Operator plate</p>
                    <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-accent">
                      Fig. 0A △
                    </p>
                  </div>
                  <div className="relative">
                    <Image
                      src={asset(site.photo)}
                      alt={`${site.name}, ${site.role}`}
                      width={720}
                      height={900}
                      className="aspect-[4/5] w-full object-cover object-[50%_50%] [filter:sepia(0.18)_saturate(0.92)_contrast(1.02)]"
                      priority
                    />
                    <span
                      aria-hidden="true"
                      className="absolute left-3 top-3 flex h-6 w-6 items-center justify-center rounded-full border border-bg bg-ink/70 font-mono text-[0.65rem] text-bg"
                    >
                      1
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute bottom-3 right-3 flex h-6 w-6 items-center justify-center rounded-full border border-bg bg-ink/70 font-mono text-[0.65rem] text-bg"
                    >
                      2
                    </span>
                  </div>
                  <figcaption className="border-t-2 border-ink px-5 py-3">
                    <p className="flex flex-wrap justify-between gap-x-4 font-mono text-[0.65rem] uppercase leading-relaxed tracking-[0.18em] text-muted">
                      <span>
                        1 — {site.name} · 2 — Field conditions, as found
                      </span>
                      <span>Scale: NTS</span>
                    </p>
                  </figcaption>
                </figure>
              )}

              <aside className="flex flex-1 flex-col border-2 border-ink bg-surface">
              <div className="flex items-center justify-between border-b-2 border-ink px-5 py-3">
                <h2 className="font-mono text-xs uppercase tracking-[0.25em]">Spec sheet</h2>
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted">
                  Rev. Dec 2026
                </p>
              </div>
              <dl className="flex flex-1 flex-col">
                {spec.map(([label, value]) => (
                  <div
                    key={label}
                    className="grid flex-1 grid-cols-[7.5rem_1fr] items-center gap-3 border-b border-border px-5 py-3 last:border-b-0"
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
                2. FIGURES ARE AS EVIDENCED IN THE DOSSIERS.
              </p>
              </aside>
            </div>
          </Reveal>
        </div>

                <Reveal delay={0.3} className="mt-12">
                  <nav aria-label="Sheet index" className="border-t-2 border-ink">
                    <p className="flex items-center justify-between pt-3 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted">
                      <span>Index of sheets</span>
                      <span className="text-accent">Continue below ↓</span>
                    </p>
                    <ul className="mt-3 grid grid-cols-4 divide-x divide-border border-y border-border">
                      {[
                        ['01', 'Overview', '#about'],
                        ['02', 'Dossiers', '#work'],
                        ['03', 'Service log', '#experience'],
                        ['04', 'Toolkit', '#skills'],
                      ].map(([no, label, href]) => (
                        <li key={href}>
                          <a
                            href={href}
                            className="block px-3 py-3 transition-colors hover:bg-surface"
                          >
                            <span className="font-mono text-[0.65rem] tracking-[0.2em] text-accent">
                              {no}
                            </span>
                            <span className="mt-1 block font-mono text-xs uppercase tracking-wide text-ink">
                              {label}
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                    <p className="pt-3 font-mono text-[0.65rem] uppercase leading-relaxed tracking-[0.18em] text-muted">
                      Deployment status — in production · Pune, hybrid · Rev. Dec 2026 △
                    </p>
                  </nav>
                </Reveal>
      </div>
    </section>
  );
}
