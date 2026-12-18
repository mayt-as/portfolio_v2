import type { SectionProps } from '@/lib/types';
import SectionShell from '../SectionShell';
import Reveal from '../Reveal';
import Icon from '../Icon';
import GatewayTrace from '../GatewayTrace';
import RfqDiagram from '../RfqDiagram';

const FIELDS = [
  ['Problem', 'problem'],
  ['Constraint', 'constraint'],
  ['Shipped', 'shipped'],
  ['Evidence', 'evidence'],
] as const;

export default function Projects({ section }: SectionProps<'projects'>) {
  return (
    <SectionShell id={section.id} title={section.title} description={section.description}>
      <div className="space-y-10">
        {section.content.items.map((project, i) => (
          <Reveal key={project.name} delay={Math.min(i, 3) * 0.04}>
            <article className="border-2 border-ink bg-surface">
              <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b-2 border-ink px-4 py-4 sm:px-6">
                <h3 className="min-w-0 break-words font-display text-2xl font-semibold leading-tight text-ink">
                  {project.code && (
                    <span className="mr-3 font-mono text-sm font-normal uppercase tracking-[0.2em] text-accent">
                      {project.code}
                    </span>
                  )}
                  {project.name}
                </h3>
                {project.period && (
                  <span className="flex-none font-mono text-xs uppercase tracking-[0.15em] text-muted">
                    {project.period} △
                  </span>
                )}
              </header>

              <div className="px-4 py-5 sm:px-6">
                <p className="max-w-3xl leading-relaxed text-muted">{project.description}</p>

                <dl className="mt-6 grid gap-x-8 gap-y-5 border-t border-border pt-5 sm:grid-cols-2">
                  {FIELDS.map(([label, key]) =>
                    project[key] ? (
                      <div key={key} className="min-w-0">
                        <dt className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-accent">
                          {label}
                        </dt>
                        <dd className="mt-1.5 break-words text-sm leading-relaxed text-muted">
                          {project[key]}
                        </dd>
                      </div>
                    ) : null
                  )}
                </dl>

                {project.diagram === 'gateway-trace' && <GatewayTrace />}
                {project.diagram === 'rfq-pipeline' && <RfqDiagram />}

                {project.stack && project.stack.length > 0 && (
                  <p className="mt-6 break-words border-t border-border pt-4 font-mono text-xs leading-relaxed text-muted">
                    <span className="uppercase tracking-[0.2em] text-ink">Stack — </span>
                    {project.stack.join(' · ')}
                  </p>
                )}

                {project.links && project.links.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-4">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-11 items-center gap-1.5 text-sm text-ink link-underline"
                      >
                        <Icon name={link.icon} size={14} />
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
