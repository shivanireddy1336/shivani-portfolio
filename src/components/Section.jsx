// Shared wrapper: consistent spacing, heading and anchor id for every section.
export default function Section({ id, title, intro, tinted, children }) {
  return (
    <section id={id} className={`py-16 sm:py-24 ${tinted ? 'bg-slate-50 dark:bg-slate-900/40' : ''}`}>
      <div className="mx-auto max-w-5xl px-5">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
        {intro && <p className="muted mt-3 max-w-xl text-lg">{intro}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  )
}
