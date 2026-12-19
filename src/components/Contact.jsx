import { useState } from 'react'
import { Github, Linkedin, Mail, Send } from 'lucide-react'
import Section from './Section'
import { contact } from '../data/content'

const empty = { name: '', email: '', subject: '', message: '' }
const configured = Boolean(contact.email || contact.formEndpoint)
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(f) {
  const e = {}
  if (f.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!EMAIL_RE.test(f.email.trim())) e.email = 'Please enter a valid email address.'
  if (f.subject.trim().length < 3) e.subject = 'Please add a subject.'
  if (f.message.trim().length < 10) e.message = 'Please write a message of at least 10 characters.'
  return e
}

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium">{label}</label>
      {children}
      {error && <p id={`${id}-error`} className="mt-1 text-sm text-red-600 dark:text-red-400">{error}</p>}
    </div>
  )
}

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('') // '', 'sending', 'sent', 'error', 'mailto'
  const [honeypot, setHoneypot] = useState('') // hidden spam trap: real visitors never fill it

  const bind = (k) => ({
    id: `contact-${k}`,
    name: k,
    value: form[k],
    className: 'input mt-1',
    'aria-invalid': errors[k] ? 'true' : undefined,
    'aria-describedby': errors[k] ? `contact-${k}-error` : undefined,
    onChange: (e) => {
      setForm({ ...form, [k]: e.target.value })
      if (errors[k]) setErrors({ ...errors, [k]: undefined })
    },
  })

  async function submit(e) {
    e.preventDefault()
    const errs = validate(form)
    setErrors(errs)
    if (Object.keys(errs).length) { setStatus(''); return }

    if (contact.formEndpoint) {
      // Real delivery through your form service. "Sent" is shown only if it accepts the message.
      setStatus('sending')
      try {
        const res = await fetch(contact.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...form, _subject: `Portfolio message: ${form.subject.trim()}`, _gotcha: honeypot }),
        })
        if (!res.ok) throw new Error('rejected')
        setStatus('sent'); setForm(empty)
      } catch { setStatus('error') }
    } else {
      // No backend: open the visitor's email app with the message filled in. Nothing is sent from here.
      const body = `${form.message.trim()}\n\nFrom: ${form.name.trim()} (${form.email.trim()})`
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(form.subject.trim())}&body=${encodeURIComponent(body)}`
      setStatus('mailto')
    }
  }

  const links = [
    { icon: Mail, label: contact.email, href: contact.email && `mailto:${contact.email}` },
    { icon: Linkedin, label: 'LinkedIn', href: contact.linkedin },
    { icon: Github, label: 'GitHub', href: contact.github },
  ].filter((l) => l.href)

  return (
    <Section id="contact" title="Contact" intro="I'm open to software developer and AI/ML opportunities. Send me a message and I'll get back to you.">
      {!configured && !links.length ? (
        <p className="muted rounded-xl border border-dashed border-slate-300 p-6 dark:border-slate-700">
          Contact details will be added soon.
          {import.meta.env.DEV && <span className="mt-2 block text-sm text-amber-600">Developer note (hidden on the live site): set your email, LinkedIn and GitHub in src/data/content.js.</span>}
        </p>
      ) : (
        <div className="grid gap-10 md:grid-cols-[1fr_1.5fr]">
          <ul className="space-y-4">
            {links.map(({ icon: Icon, label, href }) => (
              <li key={label}>
                <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="flex items-center gap-3 break-all font-medium transition hover:text-indigo-600 dark:hover:text-indigo-300">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300"><Icon size={18} /></span>{label}
                </a>
              </li>
            ))}
          </ul>

          {configured && (
            <form onSubmit={submit} noValidate method="POST" action={contact.formEndpoint || undefined} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
              <input type="text" name="_gotcha" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="contact-name" label="Name" error={errors.name}><input {...bind('name')} autoComplete="name" /></Field>
                <Field id="contact-email" label="Email" error={errors.email}><input {...bind('email')} type="email" autoComplete="email" /></Field>
              </div>
              <Field id="contact-subject" label="Subject" error={errors.subject}><input {...bind('subject')} /></Field>
              <Field id="contact-message" label="Message" error={errors.message}><textarea {...bind('message')} rows={5} /></Field>
              <button type="submit" disabled={status === 'sending'} className="btn-primary"><Send size={16} />{status === 'sending' ? 'Sending...' : 'Send message'}</button>

              {!contact.formEndpoint && <p className="muted text-sm">This form opens your email app with the message filled in.</p>}
              <div role="status" aria-live="polite" className="text-sm">
                {status === 'sent' && <p className="text-emerald-600 dark:text-emerald-400">Message sent. Thank you, I'll reply by email.</p>}
                {status === 'error' && <p className="text-red-600 dark:text-red-400">The message could not be sent. Please try again or email me directly at {contact.email}.</p>}
                {status === 'mailto' && <p className="text-slate-700 dark:text-slate-300">Your email app should open with this message ready to send. Nothing has been sent yet. If it doesn't open, write to {contact.email} directly.</p>}
              </div>
            </form>
          )}
        </div>
      )}
    </Section>
  )
}
