import type { ReactNode } from 'react';
import Reveal from './Reveal';

/** Sheet numbers, engineering-drawing style. */
const SHEET: Record<string, string> = {
  about: '01',
  work: '02',
  experience: '03',
  skills: '04',
  certifications: '05',
  education: '06',
  writing: '07',
  contact: '08',
};

export default function SectionShell({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title?: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t-2 border-ink">
      <div className="mx-auto grid w-full max-w-content gap-x-10 px-6 py-14 md:grid-cols-[11rem_1fr]">
        <div className="mb-8 md:mb-0">
          {title && (
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                {SHEET[id] ? `${SHEET[id]} / ` : ''}Sheet
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold leading-tight text-ink">
                {title}
              </h2>
              {description && (
                <p className="mt-3 font-mono text-xs leading-relaxed text-muted">{description}</p>
              )}
            </Reveal>
          )}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
