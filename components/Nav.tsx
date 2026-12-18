'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { site } from '@/content';
import { cn } from '@/lib/utils';

export default function Nav({ items }: { items: { id: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b-2 border-ink bg-bg transition-shadow duration-300',
        scrolled && 'shadow-[0_2px_0_rgba(23,21,18,0.08)]'
      )}
    >
      <nav className="mx-auto flex max-w-content items-center justify-between gap-6 px-6 py-3">
        <a href="#home" className="font-mono text-sm font-semibold uppercase tracking-wide text-ink">
          {site.name}
          <span className="ml-3 hidden font-normal normal-case tracking-normal text-muted sm:inline">
            Deployment record · Rev. Dec 2026
          </span>
        </a>

        <ul className="hidden gap-7 md:flex">
          {items.map((item, i) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="font-mono text-xs uppercase tracking-[0.15em] text-muted transition-colors hover:text-accent"
              >
                <span className="text-accent">{String(i + 1).padStart(2, '0')}</span> {item.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="text-ink md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <ul className="flex flex-col border-t border-border bg-bg px-6 pb-4 md:hidden">
          {items.map((item, i) => (
            <li key={item.id} className="border-b border-border last:border-b-0">
              <a
                href={`#${item.id}`}
                className="block py-3 font-mono text-sm uppercase tracking-[0.15em] text-ink"
                onClick={() => setOpen(false)}
              >
                <span className="text-accent">{String(i + 1).padStart(2, '0')}</span> {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
