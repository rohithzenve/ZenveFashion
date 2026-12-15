import { Download } from 'lucide-react'
import { appContent } from '../../data/siteContent'

function AppSection() {
  return (
    <section className="mt-16 rounded-2xl border border-white/10 bg-forest-900 p-6 md:p-10">
      <div className="grid gap-8 md:grid-cols-2 md:items-center">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-400">
            {appContent.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-white md:text-3xl">
            {appContent.title}
          </h2>
          <p className="mt-3 text-sm text-white/70">{appContent.text}</p>

          <a
            href={appContent.downloadUrl}
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-gold-400 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-forest-950 transition hover:bg-gold-300 active:scale-95"
          >
            <Download size={16} />
            Android app
          </a>
          <p className="mt-3 text-xs text-white/50">{appContent.meta}</p>
        </div>

        <ol className="space-y-4">
          {appContent.steps.map((step, index) => (
            <li key={step} className="flex items-start gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold-400 text-sm font-semibold text-gold-300">
                {index + 1}
              </span>
              <p className="pt-1 text-sm text-white/80">{step}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default AppSection