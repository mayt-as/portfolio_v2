import { site } from '@/content';
import Icon from './Icon';

/** Title block, as on an engineering drawing sheet. */
export default function Footer() {
  const cells: [string, string][] = [
    ['Drawn by', site.name],
    ['Role', site.role],
    ['Location', site.location ?? '—'],
    ['Revision', 'Dec 2026'],
    ['Scale', 'NTS'],
    ['Sheet', '1 of 1'],
  ];

  return (
    <footer className="border-t-2 border-ink">
      <div className="mx-auto max-w-content px-6 py-10">
        <dl className="grid grid-cols-2 border border-ink sm:grid-cols-3 lg:grid-cols-6">
          {cells.map(([label, value]) => (
            <div key={label} className="border-b border-r border-border px-4 py-3 last:border-r-0">
              <dt className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted">
                {label}
              </dt>
              <dd className="mt-1 text-sm font-medium text-ink">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex flex-col gap-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          {/* Year is rendered at build time for the static export; suppress
              the warning if a visitor hydrates across a New Year boundary. */}
          <p suppressHydrationWarning>
            &copy; {new Date().getFullYear()} {site.name}
          </p>
          <div className="flex items-center gap-5">
            {site.socials.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                aria-label={link.label}
                className="text-muted transition-colors hover:text-accent"
              >
                <Icon name={link.icon} size={18} />
              </a>
            ))}
          </div>
          {site.footerNote && <p className="font-mono text-xs">{site.footerNote}</p>}
        </div>
      </div>
    </footer>
  );
}
