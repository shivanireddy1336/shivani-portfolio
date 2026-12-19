import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { NAV, profile } from '../data/content'

export default function Navbar({ active, dark, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  const link = (id) =>
    `rounded-md px-3 py-1.5 text-sm font-medium transition ${
      active === id ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-200' : 'muted hover:text-indigo-600 dark:hover:text-indigo-300'
    }`
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur dark:border-slate-800 dark:bg-slate-950/85">
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5" aria-label="Main">
        <a href="#top" className="font-display text-lg font-bold">{profile.name.split(' ')[0]}<span className="text-indigo-600">.</span></a>
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <li key={n.id}><a href={`#${n.id}`} className={link(n.id)} aria-current={active === n.id ? 'true' : undefined}>{n.label}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-1">
          <button onClick={onToggleTheme} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} className="rounded-md p-2 hover:bg-slate-100 dark:hover:bg-slate-800">
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open} className="rounded-md p-2 hover:bg-slate-100 lg:hidden dark:hover:bg-slate-800">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-slate-200 px-5 lg:hidden dark:border-slate-800">
            {NAV.map((n) => (
              <li key={n.id}><a href={`#${n.id}`} onClick={() => setOpen(false)} className={`block py-3 ${link(n.id)}`}>{n.label}</a></li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}
