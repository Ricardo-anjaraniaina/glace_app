import Link from 'next/link'

export function PageTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <header className="mb-6">
      <h1 className="font-editorial text-3xl font-semibold text-foreground">{title}</h1>
      <p className="mt-1 text-sm text-muted">{subtitle}</p>
    </header>
  )
}

export function PeriodFilter({
  path,
  ranges,
  current,
  defaultRange,
}: {
  path: string
  ranges: readonly number[]
  current: number
  defaultRange: number
}) {
  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Période">
      {ranges.map((r) => (
        <Link
          key={r}
          href={r === defaultRange ? path : `${path}?jours=${r}`}
          aria-current={r === current ? 'true' : undefined}
          className={`rounded-full px-4 py-1.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-primary ${
            r === current
              ? 'bg-primary text-primary-foreground'
              : 'border border-border bg-surface text-foreground/75 hover:text-primary'
          }`}
        >
          {r} jours
        </Link>
      ))}
    </div>
  )
}

export function Delta({ current, previous }: { current: number; previous: number }) {
  if (previous === 0 && current === 0) return null
  if (previous === 0) {
    return <span className="text-xs text-muted">Nouveau sur la période</span>
  }
  const pct = Math.round(((current - previous) / previous) * 100)
  const up = pct >= 0
  return (
    <span
      className={`inline-flex flex-wrap items-center gap-1 text-xs font-semibold ${
        up ? 'text-emerald-700' : 'text-rose-700'
      }`}
    >
      <span aria-hidden="true">{up ? '▲' : '▼'}</span>
      {up ? '+' : ''}
      {pct} % <span className="font-normal text-muted">vs période précédente</span>
    </span>
  )
}

export function Tile({
  label,
  value,
  children,
}: {
  label: string
  value: string
  children?: React.ReactNode
}) {
  return (
    <div className="rounded-3xl border border-border bg-surface p-5 shadow-sm">
      <p className="text-sm text-muted">{label}</p>
      <p className="font-editorial mt-1 text-3xl font-semibold text-foreground">{value}</p>
      <div className="mt-1.5 min-h-4">{children}</div>
    </div>
  )
}

export interface BarItem {
  key: string
  label: string
  value: number
}

/** Barres horizontales : une seule série, donc une seule couleur, valeur toujours affichée. */
export function BarList({
  title,
  subtitle,
  items,
  format = String,
}: {
  title: string
  subtitle: string
  items: BarItem[]
  format?: (value: number) => string
}) {
  const max = Math.max(0, ...items.map((i) => i.value))
  const total = items.reduce((s, i) => s + i.value, 0)

  return (
    <section className="rounded-3xl border border-border bg-surface p-5 shadow-sm sm:p-7">
      <h2 className="font-editorial text-xl font-semibold text-foreground">{title}</h2>
      <p className="mt-1 text-xs text-muted">{subtitle}</p>
      {total === 0 ? (
        <p className="mt-6 text-sm text-muted">Aucune donnée sur la période.</p>
      ) : (
        <ul className="mt-5 space-y-3.5">
          {items.map((item) => (
            <li
              key={item.key}
              title={`${item.label} : ${format(item.value)} (${Math.round((item.value / total) * 100)} %)`}
            >
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="truncate text-foreground">{item.label}</span>
                <span className="shrink-0 font-semibold text-foreground tabular-nums">
                  {format(item.value)}
                </span>
              </div>
              <div aria-hidden="true" className="mt-1.5 h-2 rounded-r-[4px] bg-primary/10">
                <div
                  className="h-full rounded-r-[4px] bg-primary"
                  style={{ width: `${(item.value / max) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
