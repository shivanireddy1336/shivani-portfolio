import { Sparkles } from 'lucide-react'
import Section from './Section'
import { about } from '../data/content'

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-10 md:grid-cols-[1.6fr_1fr]">
        <div className="space-y-4 text-lg leading-relaxed">
          {about.paragraphs.map((p, i) => <p key={i} className={i ? 'muted' : ''}>{p}</p>)}
        </div>
        <aside className="self-start rounded-2xl border border-slate-200 p-6 dark:border-slate-800">
          <h3 className="flex items-center gap-2 font-display text-lg font-bold"><Sparkles size={18} className="text-indigo-500" />Currently focused on</h3>
          <ul className="mt-4 space-y-2.5">
            {about.focus.map((f) => <li key={f} className="flex items-center gap-3"><span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />{f}</li>)}
          </ul>
        </aside>
      </div>
    </Section>
  )
}
