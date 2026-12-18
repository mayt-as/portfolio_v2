import type { SectionProps } from '@/lib/types';
import SectionShell from '../SectionShell';
import Reveal from '../Reveal';

export default function About({ section }: SectionProps<'about'>) {
  const { paragraphs, stats } = section.content;

  return (
    <SectionShell id={section.id} title={section.title} description={section.description}>
      <div className="max-w-3xl space-y-5">
        {paragraphs.map((p, i) => (
          <Reveal key={p}>
            <p className={i === 0 ? 'text-lg leading-relaxed text-ink' : 'leading-relaxed text-muted'}>
              {p}
            </p>
          </Reveal>
        ))}
      </div>

      {stats && stats.length > 0 && (
        <Reveal delay={0.1}>
          <dl className="mt-12 grid grid-cols-2 border-2 border-ink bg-surface lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="border-b border-r border-border px-5 py-5 last:border-r-0">
                <dd className="font-display text-4xl font-semibold text-ink">{stat.value}</dd>
                <dt className="mt-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </Reveal>
      )}
    </SectionShell>
  );
}
