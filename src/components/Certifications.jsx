import { Award, ExternalLink } from 'lucide-react'
import Section from './Section'
import { certifications } from '../data/content'

export default function Certifications() {
  if (certifications.length === 0) return null
  return (
    <Section id="certifications" title="Certifications">
      <ul className="grid gap-4 sm:grid-cols-2">
        {certifications.map((c) => (
          <li key={c.title} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-indigo-300 hover:shadow-lg hover:shadow-indigo-500/10 dark:border-slate-800 dark:bg-slate-900">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 text-white"><Award size={22} /></span>
            <div>
              <h3 className="font-display text-lg font-bold leading-snug">{c.title}</h3>
              <p className="muted text-sm">{[c.issuer, c.year].filter(Boolean).join(' | ')}</p>
              {c.link && <a href={c.link} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-300"><ExternalLink size={14} />View certificate</a>}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
