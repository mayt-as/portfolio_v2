import type { SectionProps } from '@/lib/types';
import SectionShell from '../SectionShell';
import Reveal from '../Reveal';

export default function Certifications({ section }: SectionProps<'certifications'>) {
  return (
    <SectionShell id={section.id} title={section.title} description={section.description}>
      <div className="border-2 border-ink bg-surface">
        {section.content.items.map((cert, i) => {
          const inner = (
            <>
              <span className="font-mono text-xs text-accent">
                C-{String(i + 1).padStart(2, '0')}
              </span>
              <span className="min-w-0">
                <span className="block break-words font-medium text-ink">{cert.name}</span>
                <span className="mt-0.5 block break-words font-mono text-xs text-muted">
                  {cert.issuer}
                  {cert.issued && ` · Issued ${cert.issued}`}
                  {cert.expires && ` · Expires ${cert.expires}`}
                </span>
              </span>
              {cert.href && (
                <span aria-hidden="true" className="ml-auto flex-none font-mono text-accent">
                  ↗
                </span>
              )}
            </>
          );
          const className =
            'flex items-baseline gap-4 border-b border-border px-4 py-4 last:border-b-0 sm:px-6';
          return (
            <Reveal key={cert.name} delay={Math.min(i, 3) * 0.03}>
              {cert.href ? (
                <a href={cert.href} target="_blank" rel="noreferrer" className={`${className} transition-colors hover:bg-bg`}>
                  {inner}
                </a>
              ) : (
                <div className={className}>{inner}</div>
              )}
            </Reveal>
          );
        })}
      </div>
    </SectionShell>
  );
}
