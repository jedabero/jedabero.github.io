import { ArrowDown, ArrowUpRight } from 'lucide-react';
import type { SectionContent } from '@/lib/i18n';

import { Knot } from '@/components/knot';

export function Hero({ content, greeting, english }: { content: SectionContent; greeting: string; english: boolean }) {
  return (
    <section id="hero" className="wrap intro">
      <div>
        <p className="flex items-center gap-3 text-lg font-medium">
          <span className="size-2 rounded-full bg-accent-mint" aria-hidden />
          {greeting}
        </p>
        <h1 className="font-display">Full Stack<br />Engineer<span className="text-accent-mint">.</span></h1>
        <p className="intro-copy">{content.description}</p>
        <div className="mt-8 flex flex-wrap items-center gap-7">
          <a className="talk" href="#contact">{content.ctaPrimary} <ArrowUpRight size={19} /></a>
          <a href="#projects" className="flex items-center gap-2 text-sm font-semibold hover:text-accent-mint">
            {english ? "View projects" : "Ver proyectos"} <ArrowDown size={16} />
          </a>
        </div>
      </div>
      <Knot english={english} />
    </section>
  );
}
