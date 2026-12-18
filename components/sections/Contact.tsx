import { site } from '@/content';
import type { SectionProps } from '@/lib/types';
import SectionShell from '../SectionShell';
import Reveal from '../Reveal';
import Icon from '../Icon';

export default function Contact({ section }: SectionProps<'contact'>) {
  const links = section.content.links ?? site.socials;

  return (
    <SectionShell id={section.id} title={section.title} description={section.description}>
      {section.content.blurb && (
        <Reveal>
          <p className="max-w-xl font-display text-2xl font-medium leading-snug text-ink">
            {section.content.blurb}
          </p>
        </Reveal>
      )}

      <Reveal delay={0.08}>
        <div className="mt-8 flex flex-wrap gap-4">
          {links.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
              className={
                i === 0
                  ? 'inline-flex min-h-11 items-center gap-2 border-2 border-ink bg-ink px-5 py-2.5 font-mono text-sm uppercase tracking-wide text-bg transition-colors hover:border-accent hover:bg-accent'
                  : 'inline-flex min-h-11 items-center gap-2 border-2 border-ink px-5 py-2.5 font-mono text-sm uppercase tracking-wide text-ink transition-colors hover:border-accent hover:text-accent'
              }
            >
              <Icon name={link.icon} size={16} />
              {link.label}
            </a>
          ))}
        </div>
        {site.email && (
          <p className="mt-6 break-all font-mono text-sm text-muted">{site.email}</p>
        )}
      </Reveal>
    </SectionShell>
  );
}
