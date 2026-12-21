'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import {
  adjustStockAction,
  setLowStockThresholdAction,
  setStockAction,
} from '../actions'
import { formatAr } from '@/lib/admin/labels'

interface Props {
  id: string
  name: string
  category: string | null
  price: number
  stock: number | null
  threshold: number
  isActive: boolean
}

const INPUT =
  'w-24 rounded-xl border border-border bg-surface-soft px-3 py-2 text-sm outline-none transition focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10'
const BTN =
  'rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60'

function StatusBadge({ stock, threshold }: { stock: number | null; threshold: number }) {
  if (stock === null)
    return <span className="rounded-full bg-background px-3 py-0.5 text-xs font-semibold text-muted ring-1 ring-border">Non suivi</span>
  if (stock === 0)
    return <span className="rounded-full bg-rose-100 px-3 py-0.5 text-xs font-bold text-rose-800">Rupture</span>
  if (stock <= threshold)
    return <span className="rounded-full bg-amber-100 px-3 py-0.5 text-xs font-bold text-amber-900">Stock bas</span>
  return <span className="rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-bold text-emerald-900">En stock</span>
}

export function StockRow({ id, name, category, price, stock, threshold, isActive }: Props) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const [delta, setDelta] = useState('')
  const [exact, setExact] = useState('')
  const [note, setNote] = useState('')
  const [thr, setThr] = useState(String(threshold))

  function run(task: () => Promise<{ ok: boolean; error?: string }>, after?: () => void) {
    setError(null)
    startTransition(async () => {
      const res = await task()
      if (!res.ok) {
        setError(res.error ?? 'Une erreur est survenue.')
        return
      }
      after?.()
      router.refresh()
    })
  }

  const toInt = (v: string) => (/^\d+$/.test(v.trim()) ? Number(v.trim()) : NaN)

  return (
    <li className="py-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-semibold text-foreground">
            {name}
            {!isActive && <span className="ml-2 text-xs font-normal text-muted">(masqué)</span>}
          </p>
          <p className="text-xs text-muted">
            {category ?? 'Sans catégorie'} · {formatAr(price)}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <StatusBadge stock={stock} threshold={threshold} />
          <span className="w-16 text-right font-editorial text-2xl font-semibold text-foreground tabular-nums">
            {stock === null ? '∞' : stock}
          </span>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className={`${BTN} border border-border bg-surface text-primary hover:bg-primary/5`}
          >
            {open ? 'Fermer' : 'Gérer'}
          </button>
        </div>
      </div>

      {open && (
        <div className="mt-4 space-y-5 rounded-2xl bg-background p-4 sm:p-5">
          {stock === null ? (
            <div>
              <p className="text-sm text-muted">
                Le stock de ce produit n&apos;est pas suivi : il peut être commandé sans limite.
                Indiquez la quantité actuelle pour activer le suivi.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <label className="sr-only" htmlFor={`init-${id}`}>Quantité en stock</label>
                <input
                  id={`init-${id}`}
                  inputMode="numeric"
                  value={exact}
                  onChange={(e) => setExact(e.target.value)}
                  placeholder="Quantité"
                  className={INPUT}
                />
                <button
                  type="button"
                  disabled={isPending}
                  onClick={() => {
                    const q = toInt(exact)
                    if (Number.isNaN(q)) return setError('Saisissez un nombre entier positif.')
                    run(() => setStockAction(id, q, 'Activation du suivi'), () => setExact(''))
                  }}
                  className={`${BTN} bg-primary text-primary-foreground hover:bg-primary-bright`}
                >
                  Activer le suivi
                </button>
              </div>
            </div>
          ) : (
            <>
              <div>
                <p className="text-sm font-semibold text-foreground">Entrée / sortie de stock</p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <label className="sr-only" htmlFor={`delta-${id}`}>Quantité</label>
                  <input
                    id={`delta-${id}`}
                    inputMode="numeric"
                    value={delta}
                    onChange={(e) => setDelta(e.target.value)}
                    placeholder="Quantité"
                    className={INPUT}
                  />
                  <label className="sr-only" htmlFor={`note-${id}`}>Note</label>
                  <input
                    id={`note-${id}`}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Note (facultatif)"
                    maxLength={200}
                    className={`${INPUT} w-full sm:w-56`}
                  />
                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() => {
                      const q = toInt(delta)
                      if (Number.isNaN(q) || q === 0) return setError('Saisissez un nombre entier positif.')
                      run(() => adjustStockAction(id, q, 'restock', note), () => { setDelta(''); setNote('') })
                    }}
                    className={`${BTN} bg-primary text-primary-foreground hover:bg-primary-bright`}
                  >
                    + Réapprovisionner
                  </button>
                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() => {
                      const q = toInt(delta)
                      if (Number.isNaN(q) || q === 0) return setError('Saisissez un nombre entier positif.')
                      run(() => adjustStockAction(id, -q, 'adjustment', note), () => { setDelta(''); setNote('') })
                    }}
                    className={`${BTN} border border-border bg-surface text-foreground hover:bg-surface-soft`}
                  >
                    − Retirer (casse, perte…)
                  </button>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <p className="text-sm font-semibold text-foreground">Corriger l&apos;inventaire</p>
                  <div className="mt-2 flex items-center gap-2">
                    <label className="sr-only" htmlFor={`exact-${id}`}>Quantité exacte</label>
                    <input
                      id={`exact-${id}`}
                      inputMode="numeric"
                      value={exact}
                      onChange={(e) => setExact(e.target.value)}
                      placeholder={String(stock)}
                      className={INPUT}
                    />
                    <button
                      type="button"
                      disabled={isPending}
                      onClick={() => {
                        const q = toInt(exact)
                        if (Number.isNaN(q)) return setError('Saisissez un nombre entier positif.')
                        run(() => setStockAction(id, q, note || 'Inventaire'), () => setExact(''))
                      }}
                      className={`${BTN} border border-border bg-surface text-primary hover:bg-primary/5`}
                    >
                      Définir
                    </button>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Seuil de stock bas</p>
                  <div className="mt-2 flex items-center gap-2">
                    <label className="sr-only" htmlFor={`thr-${id}`}>Seuil</label>
                    <input
                      id={`thr-${id}`}
                      inputMode="numeric"
                      value={thr}
                      onChange={(e) => setThr(e.target.value)}
                      className={INPUT}
                    />
                    <button
                      type="button"
                      disabled={isPending}
                      onClick={() => {
                        const q = toInt(thr)
                        if (Number.isNaN(q)) return setError('Seuil invalide.')
                        run(() => setLowStockThresholdAction(id, q))
                      }}
                      className={`${BTN} border border-border bg-surface text-primary hover:bg-primary/5`}
                    >
                      Enregistrer
                    </button>
                  </div>
                </div>
              </div>

              <button
                type="button"
                disabled={isPending}
                onClick={() => {
                  if (window.confirm(`Arrêter le suivi du stock de « ${name} » ? Il pourra être commandé sans limite.`)) {
                    run(() => setStockAction(id, null, ''))
                  }
                }}
                className="text-xs font-semibold text-rose-700 hover:underline focus-visible:outline-2 focus-visible:outline-rose-600"
              >
                Arrêter le suivi du stock
              </button>
            </>
          )}

          {error && (
            <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
              {error}
            </p>
          )}
        </div>
      )}
    </li>
  )
}
