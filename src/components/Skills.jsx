import Section from './Section'
import { skills } from '../data/content'

// Plain grouped rows (no fake proficiency bars).
export default function Skills() {
  return (
    <Section id="skills" title="Technical skills" intro="Languages, tools and concepts I work with." tinted>
      <dl className="divide-y divide-slate-200 dark:divide-slate-800">
        {skills.map((group) => (
          <div key={group.title} className="grid gap-3 py-5 sm:grid-cols-[14rem_1fr]">
            <dt className="font-display text-lg font-bold">{group.title}</dt>
            <dd className="flex flex-wrap gap-2">
              {group.items.map((s) => <span key={s} className="badge">{s}</span>)}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
