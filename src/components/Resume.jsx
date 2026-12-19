import { Eye, FileText } from 'lucide-react'
import Section from './Section'
import ResumeButton from './ResumeButton'
import useResumeStatus from '../hooks/useResumeStatus'
import { profile } from '../data/content'

export default function Resume() {
  const ok = useResumeStatus(profile.resumeUrl)
  return (
    <Section id="resume" title="Resume" tinted>
      <div className="flex flex-col gap-6 rounded-2xl border border-slate-200 p-6 sm:flex-row sm:items-center sm:p-8 dark:border-slate-800">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300"><FileText size={28} /></span>
        <div>
          <h3 className="font-display text-lg font-bold">{profile.name} | Resume</h3>
          <p className="muted mt-1 max-w-md">My education, skills, projects and certifications on a single page.</p>
        </div>
        <div className="flex flex-wrap gap-3 sm:ml-auto">
          {ok !== false && <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost"><Eye size={16} />View resume</a>}
          <ResumeButton className="btn-primary" label="Download PDF" />
        </div>
      </div>
    </Section>
  )
}
