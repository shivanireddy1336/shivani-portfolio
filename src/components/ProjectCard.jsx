import { motion } from 'framer-motion'
import { CheckCircle2, ExternalLink, Github, Route, ShieldCheck } from 'lucide-react'

const ICONS = { route: Route, shield: ShieldCheck }

function Links({ github, demo }) {
  return (
    <div className="mt-7 flex flex-wrap gap-3">
      {github ? (
        <a href={github} target="_blank" rel="noreferrer" className="btn-primary"><Github size={16} />GitHub repository</a>
      ) : (
        <span className="btn-disabled" aria-disabled="true"><Github size={16} />Repository coming soon</span>
      )}
      {demo && <a href={demo} target="_blank" rel="noreferrer" className="btn-ghost"><ExternalLink size={16} />Live demo</a>}
    </div>
  )
}

export default function ProjectCard({ p, index }) {
  const Icon = ICONS[p.icon] || Route
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }} whileHover={{ y: -4 }}
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-xl hover:shadow-indigo-500/10 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="h-1.5 bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-400" />
      <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 text-white"><Icon size={22} /></span>
            <span className="badge">{p.category}</span>
          </div>
          <h3 className="mt-5 text-xl font-bold leading-snug sm:text-2xl">{p.title}</h3>
          <p className="muted mt-4 leading-relaxed">{p.overview}</p>
          <h4 className="mt-6 font-display font-bold">Key features</h4>
          <ul className="mt-3 space-y-2.5">
            {p.highlights.map((h) => (
              <li key={h} className="flex gap-3"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-indigo-500" /><span className="muted">{h}</span></li>
            ))}
          </ul>
          <Links github={p.github} demo={p.demo} />
        </div>

        <aside className="self-start rounded-xl bg-slate-50 p-5 dark:bg-slate-800/50">
          <h4 className="font-display font-bold">At a glance</h4>
          <dl className="mt-4 space-y-3">
            {p.glance.map((g) => (
              <div key={g.label}><dt className="muted text-sm">{g.label}</dt><dd className="font-semibold">{g.value}</dd></div>
            ))}
          </dl>
          <h4 className="mt-6 font-display font-bold">Technologies</h4>
          <div className="mt-3 flex flex-wrap gap-2">{p.tech.map((t) => <span key={t} className="badge">{t}</span>)}</div>
        </aside>
      </div>
    </motion.article>
  )
}
