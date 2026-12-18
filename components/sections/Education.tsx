import Image from 'next/image';
import type { SectionProps } from '@/lib/types';
import { asset } from '@/lib/utils';
import SectionShell from '../SectionShell';
import Reveal from '../Reveal';

export default function Education({ section }: SectionProps<'education'>) {
  return (
    <SectionShell id={section.id} title={section.title} description={section.description}>
      <div className="space-y-6">
        {section.content.items.map((edu, i) => (
          <Reveal key={edu.institution} delay={i * 0.04}>
            <div className="flex gap-4 border-b border-border pb-6">
              {edu.logo && (
                <Image
                  src={asset(edu.logo)}
                  alt={edu.institution}
                  width={44}
                  height={44}
                  className="h-11 w-11 flex-none border border-ink bg-surface object-contain p-1.5 grayscale"
                />
              )}
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="break-words font-display text-xl font-semibold text-ink">
                    {edu.institution}
                  </h3>
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
                    {edu.period}
                  </span>
                </div>
                <p className="mt-1 text-muted">{edu.degree}</p>
                {edu.detail && <p className="font-mono text-xs text-muted">{edu.detail}</p>}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
