import { Download } from 'lucide-react'
import useResumeStatus from '../hooks/useResumeStatus'
import { profile } from '../data/content'

// Download button that never leads to a broken link: shows a disabled state until the PDF exists.
export default function ResumeButton({ className = 'btn-ghost', label = 'Download resume' }) {
  const ok = useResumeStatus(profile.resumeUrl)
  if (ok === false) {
    return <span className="btn-disabled" aria-disabled="true"><Download size={18} />Resume coming soon</span>
  }
  return <a href={profile.resumeUrl} download={profile.resumeFileName} className={className}><Download size={18} />{label}</a>
}
