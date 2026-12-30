import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/lib/data/projects';
import type { ProjectsContent, Locale } from '@/lib/i18n';
import Link from 'next/link';

function Cover({ logistics }: { logistics: boolean }) {
  return (
    <svg viewBox="0 0 560 320" aria-hidden className="w-full">
      {logistics ? (
        <>
          <defs>
            <pattern id="city" patternUnits="userSpaceOnUse" width="84" height="64" patternTransform="rotate(-32)">
              <path d="M0 0H84V64H0ZM42 0V64M0 21H84M0 42H42" fill="none" stroke="#94c4ae" strokeWidth="2" />
            </pattern>
          </defs>
          <path fill="#bef1d5" d="M0 0h560v320H0z" />
          <path fill="url(#city)" d="M0 0h560v320H0z" />
          <path d="M420 -20 Q330 100 450 140 T480 350" fill="none" stroke="#8fbcca" strokeWidth="34" />
          <path d="M-20 270 174 149 238 251 495 90 560 194" fill="none" stroke="#145741" strokeWidth="7" />
          {[[174,149],[238,251],[495,90]].map(([x,y]) => (
            <circle key={x} cx={x} cy={y} r="10" fill="#fff" stroke="#145741" strokeWidth="6" />
          ))}
          <rect x="38" y="36" width="132" height="68" rx="10" fill="#12382d" />
          <text x="104" y="84" textAnchor="middle" fill="#bef1d5" fontSize="44" fontWeight="800">EKA</text>
        </>
      ) : (
        <>
          <path fill="#d4c6ff" d="M0 0h560v320H0z" />
          <g transform="translate(335 162) rotate(16)">
            <path d="M-94 151H48L152 240H-34Z" fill="#ae98e2" />
            <path d="M-66 -52v-39a50 50 0 0 1 100 0v39" fill="none" stroke="#402460" strokeWidth="14" />
            <path d="M-96 -60H52V158H-96Z" fill="#512e79" />
            <path d="M52 -60 97 -85V132L52 158Z" fill="#33194d" />
            <path d="M-96 -60 -52 -85H97L52 -60Z" fill="#774da7" />
            <path d="M-68 -50v-43a47 47 0 0 1 94 0v43" fill="none" stroke="#674094" strokeWidth="11" />
            <text x="-23" y="57" fill="#f6daaf" textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize="28">Chill-n-Go</text>
          </g>
          <g fill="#512e79" fontFamily="Georgia, serif" fontSize="57" fontStyle="italic">
            <text x="36" y="92">Chill</text><text x="36" y="147">-n-Go</text>
          </g>
        </>
      )}
    </svg>
  );
}

export function Projects({ content, locale }: { content: ProjectsContent; locale: Locale }) {
  return (
    <section id="projects" className="wrap work">
      <div className="flex items-baseline justify-between gap-4 mb-8">
        <h2 className="font-display">{content.title}</h2>
        <span className="font-mono text-accent-mint">({projects.length})</span>
      </div>
      <div className="grid md:grid-cols-2 gap-x-6">
        {projects.map(project => {
          const logistics = project.slug === 'fullstack-labs-logistica';
          const featured = logistics || project.slug === 'fullstack-labs-distribucion';
          return (
            <Link key={project.slug} href={`/${locale}/projects/${project.slug}`}
              className={featured ? 'project featured' : 'project'}>
              {featured && <div className="overflow-hidden rounded-xl"><Cover logistics={logistics} /></div>}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-base-muted">{project.company} · {project.domain}</p>
                  <h3 className="font-display text-2xl tracking-tight font-medium mt-1">{project.name}</h3>
                </div>
                <ArrowUpRight className="shrink-0" aria-hidden />
              </div>
              <p className="text-base-muted leading-relaxed">{project.summary[locale]}</p>
              <p className="font-mono text-xs text-accent-mint">{project.stack.join(' / ')}</p>
              <span className="sr-only">{content.cta}</span>
            </Link>
          );
        })}
      </div>
      <p className="text-base-muted mt-6 max-w-2xl">{content.description}</p>
    </section>
  );
}
