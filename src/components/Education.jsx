import Section from './Section'
import { education } from '../data/content'

// A real sequence, so a timeline fits here.
export default function Education() {
  return (
    <Section id="education" title="Education" tinted>
      <ol className="relative ml-2 border-l-2 border-indigo-200 dark:border-indigo-500/30">
        {education.map((e) => {
          const meta = [e.period, e.detail].filter(Boolean).join(' | ')
          return (
            <li key={e.degree} className="relative pb-10 pl-8 last:pb-0">
              <span className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-4 border-white bg-indigo-600 dark:border-slate-950" />
              <h3 className="text-lg font-bold sm:text-xl">{e.degree}</h3>
              <p className="mt-1 font-medium">{e.school}</p>
              {meta && <p className="muted mt-1 text-sm">{meta}</p>}
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
