'use client';

import type { Locale } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { usePathname, useRouter } from 'next/navigation';

const STORAGE_KEY = 'preferred-lang';


type Props = {
  current: Locale;
  className?: string;
};

export function LangSwitcher({ current, className }: Props) {
  const router = useRouter();
  const pathname = usePathname();

  function handleChange(locale: Locale) {
    if (locale === current) return;
    localStorage.setItem(STORAGE_KEY, locale);
    const suffix = pathname.startsWith(`/${current}/`) ? pathname.slice(3) : "";
    router.push(`/${locale}${suffix}${window.location.hash}`);
  }

  return (
    <div className={cn('flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-1 py-0.5', className)}>
      {(['es', 'en'] as Locale[]).map((locale) => (
        <button
          key={locale}
          type="button"
          onClick={() => handleChange(locale)}
          className={cn(
            'px-2 py-1 text-xs rounded-full transition-colors',
            current === locale
              ? 'bg-accent-mint/20 text-accent-mint'
              : 'text-base-muted hover:text-base-text'
          )}
          aria-pressed={current === locale}
        >
          {locale.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
