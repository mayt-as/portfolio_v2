import type { SectionProps } from '@/lib/types';
import SectionShell from '../SectionShell';
import Reveal from '../Reveal';

export default function Writing({ section }: SectionProps<'writing'>) {
  return (
    <SectionShell id={section.id} title={section.title} description={section.description}>
      <div>
        {section.content.items.map((item, i) => {
          const isExternal = item.href.startsWith('http');
          return (
            <Reveal key={item.href} delay={Math.min(i, 3) * 0.04}>
              <a
                href={item.href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noreferrer' : undefined}
                className="group block border-b border-border py-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="min-w-0 break-words font-display text-xl font-semibold text-ink link-underline">
                    {item.title}
                  </h3>
                  {item.date && (
                    <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
                      {item.date}
                    </span>
                  )}
                </div>
                {item.description && (
                  <p className="mt-1 break-words text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                )}
                {item.source && (
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-muted">
                    {item.source}
                  </p>
                )}
              </a>
            </Reveal>
          );
        })}
      </div>
    </SectionShell>
  );
}
