import { useEffect, useState } from 'react'

// null = checking, true = a PDF exists at the URL, false = not available yet.
// External https links are trusted (the browser cannot check them across sites).
export default function useResumeStatus(url) {
  const [ok, setOk] = useState(null)
  useEffect(() => {
    if (!url) { setOk(false); return }
    if (/^https?:\/\//i.test(url)) { setOk(true); return }
    let cancelled = false
    fetch(url, { method: 'HEAD' })
      .then((r) => !cancelled && setOk(r.ok && (r.headers.get('content-type') || '').includes('pdf')))
      .catch(() => !cancelled && setOk(false))
    return () => { cancelled = true }
  }, [url])
  return ok
}
