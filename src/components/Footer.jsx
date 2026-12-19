import { Github, Linkedin, Mail } from 'lucide-react'
import { contact, profile } from '../data/content'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 py-8 dark:border-slate-800">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-5 sm:flex-row">
        <p className="muted text-sm">© {new Date().getFullYear()} {profile.name}. Built with React, Vite and Tailwind CSS.</p>
        <div className="flex gap-4">
          {contact.github && <a href={contact.github} aria-label="GitHub" target="_blank" rel="noopener noreferrer"><Github size={20} /></a>}
          {contact.linkedin && <a href={contact.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><Linkedin size={20} /></a>}
          {contact.email && <a href={`mailto:${contact.email}`} aria-label="Email"><Mail size={20} /></a>}
        </div>
      </div>
    </footer>
  )
}
