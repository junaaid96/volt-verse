import { ExternalLink } from 'lucide-react'
import type { LabAccent, RelatedLab } from '../data/relatedLabs'

const accents: Record<
  LabAccent,
  { card: string; primary: string }
> = {
  amber: {
    card: 'hover:border-amber/60 dark:hover:border-amberbright/50',
    primary: 'bg-amber text-white hover:brightness-90',
  },
  leaf: {
    card: 'hover:border-leaf/60 dark:hover:border-leafbright/50',
    primary: 'bg-leaf text-white hover:bg-leafdeep',
  },
  signal: {
    card: 'hover:border-signal/60 dark:hover:border-signal/70',
    primary: 'bg-signal text-white hover:bg-signaldeep',
  },
  clay: {
    card: 'hover:border-clay/60 dark:hover:border-claybright/50',
    primary: 'bg-clay text-white hover:brightness-90',
  },
  teal: {
    card: 'hover:border-teal/60 dark:hover:border-teal/70',
    primary: 'bg-teal text-white hover:brightness-90',
  },
  spruce: {
    card: 'hover:border-spruce/50 dark:hover:border-sage/40',
    primary: 'bg-spruce text-white hover:bg-pine dark:bg-foam dark:text-pine dark:hover:bg-white',
  },
}

function ExternalHint() {
  return <span className="sr-only"> (opens in a new tab)</span>
}

export function LabCard({ lab }: { lab: RelatedLab }) {
  const tone = accents[lab.accent]

  return (
    <article
      className={`flex h-full flex-col rounded-xl border border-line bg-card p-5 transition-colors duration-200 has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-leaf dark:border-edge dark:bg-moss dark:has-[a:focus-visible]:ring-leafbright ${tone.card}`}
    >
      <div className="flex items-start justify-between gap-2">
        {lab.badge ? (
          <span
            className={
              lab.badgeEmphasis
                ? 'rounded-full bg-pine px-2.5 py-1 font-mono text-[11px] font-bold tracking-wide text-foam uppercase dark:bg-foam dark:text-pine'
                : 'rounded-full bg-linelight px-2.5 py-1 font-mono text-[11px] font-bold tracking-wide text-fog uppercase dark:bg-mosslight dark:text-mist'
            }
          >
            {lab.badge}
          </span>
        ) : (
          <span />
        )}
      </div>

      <h3 className="font-display mt-3 text-2xl font-bold leading-tight text-ink dark:text-foam">
        <a
          href={lab.href}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-sm transition-colors hover:text-leaf dark:hover:text-leafbright"
        >
          {lab.title}
          <ExternalHint />
        </a>
      </h3>
      {lab.subtitle ? (
        <p className="mt-0.5 text-sm font-semibold text-ink/80 dark:text-foam/80">{lab.subtitle}</p>
      ) : null}
      <p className="mt-1 text-sm leading-relaxed text-fog dark:text-mist">{lab.description}</p>

      {lab.tags.length > 0 ? (
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Topics">
          {lab.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md bg-linelight px-2 py-0.5 font-mono text-[11px] text-fog dark:bg-mosslight dark:text-mist"
            >
              {tag}
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
        <a
          href={lab.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${lab.title} live (opens in a new tab)`}
          className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold transition ${tone.primary}`}
        >
          Open live
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
        {lab.deepLink ? (
          <a
            href={lab.deepLink.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${lab.deepLink.label} (opens in a new tab)`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-transparent px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-leaf hover:bg-palegreen dark:border-edge dark:text-foam dark:hover:border-leafbright dark:hover:bg-fern"
          >
            {lab.deepLink.label}
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </article>
  )
}
