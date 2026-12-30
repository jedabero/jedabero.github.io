'use client';

import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import type { NavContent, Locale } from '@/lib/i18n';
import { LangSwitcher } from '@/components/lang-switcher';

export function Navbar({ content, currentLocale }: { content: NavContent; currentLocale: Locale }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="masthead" onKeyDown={event => {
      if (event.key === 'Escape') setOpen(false);
    }}>
      <div className="wrap flex items-center gap-5">
        <Link href={`/${currentLocale}#hero`} onClick={() => setOpen(false)}
          className="mr-auto flex gap-2 items-center text-2xl font-display font-bold tracking-tighter">
          <svg width="36" height="28" viewBox="0 0 36 28" fill="currentColor" className="text-accent-mint" aria-hidden>
            <path d="M0 12 4 5l4 7zM0 23l4-7 4 7zM9 23 20 4h5L14 23zm10 0L30 4h5L24 23z" />
          </svg>
          {content.brand}
        </Link>
        <nav id="links" data-open={open}>
          {content.links.map(link => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>
          ))}
        </nav>
        <LangSwitcher current={currentLocale} />
        <button className="md:hidden" aria-controls="links" aria-expanded={open}
          aria-label={currentLocale === 'es' ? 'Menú' : 'Menu'} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
