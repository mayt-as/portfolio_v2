import type { SectionProps } from '@/lib/types';
import SectionShell from '../SectionShell';
import Reveal from '../Reveal';

/** Toolkit as an index: ruled rows, no pill cloud. */
export default function Skills({ section }: SectionProps<'skills'>) {
  return (
    <SectionShell id={section.id} title={section.title} description={section.description}>
      <div className="border-2 border-ink bg-surface">
        {section.content.groups.map((group, i) => (
          <Reveal key={group.label} delay={Math.min(i, 3) * 0.03}>
            <div className="grid gap-x-8 gap-y-2 border-b border-border px-4 py-5 last:border-b-0 sm:px-6 md:grid-cols-[12rem_1fr]">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-ink">
                <span className="mr-2 text-accent">{String(i + 1).padStart(2, '0')}</span>
                {group.label}
              </h3>
              <p className="min-w-0 break-words leading-relaxed text-muted">
                {group.items.join(' · ')}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
