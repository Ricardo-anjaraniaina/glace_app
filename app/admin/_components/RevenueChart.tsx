'use client'

import { useMemo, useState } from 'react'
import { formatAr } from '@/lib/admin/labels'

export interface ChartPoint {
  day: string // AAAA-MM-JJ
  revenue: number
  orders: number
}

/** Pas « rond » pour l'axe vertical (1, 2, 5 × 10^n). */
function niceMax(value: number): { max: number; step: number } {
  if (value <= 0) return { max: 4, step: 1 }
  const rough = value / 4
  const pow = 10 ** Math.floor(Math.log10(rough))
  const frac = rough / pow
  const stepBase = frac <= 1 ? 1 : frac <= 2 ? 2 : frac <= 5 ? 5 : 10
  const step = stepBase * pow
  return { max: Math.ceil(value / step) * step, step }
}

function compact(value: number): string {
  if (value >= 1_000_000) return `${+(value / 1_000_000).toFixed(1)} M`
  if (value >= 1_000) return `${+(value / 1_000).toFixed(1)} k`
  return String(value)
}

function longDate(day: string): string {
  return new Date(`${day}T12:00:00`).toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
}

function shortDate(day: string): string {
  return new Date(`${day}T12:00:00`).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short',
  })
}

export function RevenueChart({ data }: { data: ChartPoint[] }) {
  const [active, setActive] = useState<number | null>(null)
  const [tableView, setTableView] = useState(false)

  const { max, step } = useMemo(
    () => niceMax(Math.max(0, ...data.map((d) => d.revenue))),
    [data]
  )
  const ticks = useMemo(() => {
    const out: number[] = []
    for (let v = 0; v <= max + 1e-9; v += step) out.push(v)
    return out
  }, [max, step])

  const peakIndex = useMemo(() => {
    let best = -1
    let bestValue = 0
    data.forEach((d, i) => {
      if (d.revenue > bestValue) {
        bestValue = d.revenue
        best = i
      }
    })
    return best
  }, [data])

  // Une étiquette de date sur ~6 colonnes pour éviter toute collision.
  const labelEvery = Math.max(1, Math.ceil(data.length / 6))
  const total = data.reduce((s, d) => s + d.revenue, 0)

  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-3">
        <p className="text-xs text-muted">Chiffre d&apos;affaires par jour, commandes non annulées</p>
        <button
          type="button"
          onClick={() => setTableView((v) => !v)}
          aria-pressed={tableView}
          className="rounded-full px-3 py-1 text-xs font-semibold text-primary ring-1 ring-border transition hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-primary"
        >
          {tableView ? 'Voir le graphique' : 'Voir le tableau'}
        </button>
      </div>

      {tableView ? (
        <div className="max-h-72 overflow-auto rounded-2xl border border-border">
          <table className="w-full text-sm">
            <caption className="sr-only">Chiffre d&apos;affaires quotidien</caption>
            <thead className="sticky top-0 bg-surface-soft text-left text-xs text-muted">
              <tr>
                <th scope="col" className="px-4 py-2 font-semibold">Jour</th>
                <th scope="col" className="px-4 py-2 text-right font-semibold">Commandes</th>
                <th scope="col" className="px-4 py-2 text-right font-semibold">CA</th>
              </tr>
            </thead>
            <tbody>
              {[...data].reverse().map((d) => (
                <tr key={d.day} className="border-t border-border/70">
                  <td className="px-4 py-2 capitalize">{longDate(d.day)}</td>
                  <td className="px-4 py-2 text-right tabular-nums">{d.orders}</td>
                  <td className="px-4 py-2 text-right font-semibold tabular-nums">{formatAr(d.revenue)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-border bg-surface-soft font-semibold">
                <td className="px-4 py-2">Total</td>
                <td className="px-4 py-2 text-right tabular-nums">{data.reduce((s, d) => s + d.orders, 0)}</td>
                <td className="px-4 py-2 text-right tabular-nums">{formatAr(total)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      ) : (
        <div
          role="img"
          aria-label={`Chiffre d'affaires sur ${data.length} jours, total ${formatAr(total)}. Utilisez « Voir le tableau » pour le détail.`}
          className="flex gap-2"
        >
          {/* Axe vertical */}
          <div className="relative h-56 w-10 shrink-0 text-right text-[11px] text-muted tabular-nums sm:w-12">
            {ticks.map((t) => (
              <span
                key={t}
                className="absolute right-0 translate-y-1/2 leading-none"
                style={{ bottom: `${(t / max) * 100}%` }}
              >
                {compact(t)}
              </span>
            ))}
          </div>

          <div className="min-w-0 flex-1">
            {/* Zone de tracé */}
            <div className="relative h-56">
              {ticks.map((t) => (
                <div
                  key={t}
                  aria-hidden="true"
                  className="absolute inset-x-0 border-t border-border/70"
                  style={{ bottom: `${(t / max) * 100}%` }}
                />
              ))}

              <div className="absolute inset-0 flex" onPointerLeave={() => setActive(null)}>
                {data.map((d, i) => {
                  const h = (d.revenue / max) * 100
                  const isActive = active === i
                  return (
                    <div
                      key={d.day}
                      tabIndex={0}
                      aria-label={`${longDate(d.day)} : ${formatAr(d.revenue)}, ${d.orders} commande${d.orders > 1 ? 's' : ''}`}
                      onPointerEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onBlur={() => setActive(null)}
                      className="relative flex flex-1 items-end justify-center outline-none"
                    >
                      {isActive && (
                        <div
                          aria-hidden="true"
                          className="absolute inset-y-0 w-full bg-primary/5"
                        />
                      )}
                      {d.revenue > 0 && (
                        <div
                          className={`relative w-full max-w-6 rounded-t-[4px] transition-colors ${
                            isActive ? 'bg-primary-bright' : 'bg-primary'
                          }`}
                          style={{ height: `${h}%`, minHeight: 2, marginInline: 1 }}
                        >
                          {i === peakIndex && !isActive && (
                            <span className="pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2 text-[11px] font-semibold whitespace-nowrap text-foreground tabular-nums">
                              {compact(d.revenue)}
                            </span>
                          )}
                        </div>
                      )}

                      {isActive && (
                        <div
                          role="tooltip"
                          className={`pointer-events-none absolute bottom-full z-10 mb-2 w-44 rounded-xl border border-border bg-surface px-3 py-2 text-xs shadow-lg ${
                            i < data.length / 2 ? 'left-0' : 'right-0'
                          }`}
                        >
                          <p className="font-semibold text-foreground capitalize">{longDate(d.day)}</p>
                          <p className="mt-1 flex items-center gap-2">
                            <span aria-hidden="true" className="h-0.5 w-3 rounded bg-primary" />
                            <strong className="text-sm text-foreground tabular-nums">{formatAr(d.revenue)}</strong>
                          </p>
                          <p className="mt-0.5 text-muted">
                            {d.orders} commande{d.orders > 1 ? 's' : ''}
                          </p>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Axe horizontal */}
            <div className="mt-2 flex" aria-hidden="true">
              {data.map((d, i) => (
                <div key={d.day} className="relative flex-1">
                  {(data.length - 1 - i) % labelEvery === 0 && (
                    <span className="absolute left-1/2 -translate-x-1/2 text-[11px] whitespace-nowrap text-muted">
                      {shortDate(d.day)}
                    </span>
                  )}
                </div>
              ))}
            </div>
            <div className="h-4" />
          </div>
        </div>
      )}
    </div>
  )
}
