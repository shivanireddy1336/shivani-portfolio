import { motion } from 'framer-motion'
import { CalendarDays, FolderGit2, GraduationCap, Github, Linkedin, Mail, Target } from 'lucide-react'
import ResumeButton from './ResumeButton'
import { contact, profile } from '../data/content'

const initials = profile.name.split(' ').map((w) => w[0]).join('').slice(0, 2)

const facts = [
  { icon: GraduationCap, label: 'Degree', value: profile.degree },
  { icon: CalendarDays, label: 'Graduating', value: profile.graduation },
  { icon: Target, label: 'Seeking', value: profile.seeking },
]

const socials = [
  { icon: Github, label: 'GitHub', href: contact.github },
  { icon: Linkedin, label: 'LinkedIn', href: contact.linkedin },
  { icon: Mail, label: 'Email', href: contact.email && `mailto:${contact.email}` },
].filter((s) => s.href)

export default function Hero() {
  return (
    <section id="top" className="bg-grid relative overflow-hidden">
      <motion.div aria-hidden className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-indigo-300/30 blur-3xl dark:bg-indigo-600/20"
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }} transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.div aria-hidden className="pointer-events-none absolute -right-20 top-40 h-80 w-80 rounded-full bg-violet-300/30 blur-3xl dark:bg-violet-600/20"
        animate={{ x: [0, -40, 0], y: [0, -30, 0] }} transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }} />

      <div className="relative mx-auto grid max-w-5xl items-center gap-10 px-5 py-14 sm:py-24 md:grid-cols-[1.5fr_1fr] md:gap-14">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="order-last md:order-first">
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" /></span>
            {profile.status}
          </p>
          <h1 className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">{profile.name}</h1>
          <p className="mt-4 bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-lg font-semibold text-transparent sm:text-xl dark:from-indigo-300 dark:to-violet-300">{profile.headline}</p>
          <p className="muted mt-5 max-w-xl text-base leading-relaxed sm:text-lg">{profile.intro}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary"><FolderGit2 size={18} />View my projects</a>
            <ResumeButton />
            {socials.length > 0 && (
              <div className="flex gap-1 sm:ml-2">
                {socials.map(({ icon: Icon, label, href }) => (
                  <a key={label} href={href} aria-label={label} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="rounded-lg p-2.5 text-slate-600 transition hover:bg-indigo-50 hover:text-indigo-600 dark:text-slate-300 dark:hover:bg-slate-800"><Icon size={20} /></a>
                ))}
              </div>
            )}
          </div>

          <dl className="mt-10 grid gap-5 border-t border-slate-200 pt-6 sm:grid-cols-3 dark:border-slate-800">
            {facts.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-3">
                <Icon size={18} className="mt-0.5 shrink-0 text-indigo-500" />
                <div><dt className="muted text-sm">{label}</dt><dd className="font-semibold leading-snug">{value}</dd></div>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.15 }} className="order-first mx-auto md:order-last">
          <div className="relative">
            <div aria-hidden className="absolute -inset-3 rotate-3 rounded-[2.2rem] border border-indigo-200 dark:border-indigo-500/30" />
            <div className="relative rounded-[2rem] bg-gradient-to-br from-indigo-500 to-violet-500 p-1">
              {profile.photo ? (
                <div className="group overflow-hidden rounded-[1.8rem]">
                  <img src={profile.photo} alt={`Portrait of ${profile.name}`} width="960" height="1280" fetchPriority="high"
                    className="aspect-[4/5] w-48 object-cover object-[50%_18%] transition duration-500 group-hover:scale-[1.03] sm:w-64 lg:w-72" />
                </div>
              ) : (
                <div role="img" aria-label="Profile photo placeholder" className="flex h-44 w-44 items-center justify-center rounded-[1.8rem] bg-white font-display text-6xl font-bold text-indigo-600 sm:h-72 sm:w-72 sm:text-7xl dark:bg-slate-900 dark:text-indigo-300">{initials}</div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
