'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import {
  markPaymentPaidAction,
  updateOrderStatusAction,
} from '../actions'
import { NEXT_ACTION_LABELS } from '@/lib/admin/labels'

interface Props {
  orderId: string
  orderNumber: string
  nextStatus: string | null
  cancellable: boolean
  pendingPaymentId: string | null
}

export function OrderActions({
  orderId,
  orderNumber,
  nextStatus,
  cancellable,
  pendingPaymentId,
}: Props) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)

  function run(task: () => Promise<{ ok: boolean; error?: string }>) {
    setError(null)
    startTransition(async () => {
      const res = await task()
      if (!res.ok) setError(res.error ?? 'Une erreur est survenue.')
      else router.refresh()
    })
  }

  if (!nextStatus && !cancellable && !pendingPaymentId) return null

  return (
    <div className="mt-4 border-t border-border/60 pt-4">
      <div className="flex flex-wrap items-center gap-2.5">
        {nextStatus && (
          <button
            type="button"
            disabled={isPending}
            onClick={() => run(() => updateOrderStatusAction(orderId, nextStatus))}
            className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60"
          >
            {isPending ? 'Mise à jour…' : NEXT_ACTION_LABELS[nextStatus]}
          </button>
        )}
        {pendingPaymentId && (
          <button
            type="button"
            disabled={isPending}
            onClick={() => run(() => markPaymentPaidAction(pendingPaymentId))}
            className="rounded-full border border-emerald-300 bg-emerald-50 px-5 py-2 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 disabled:opacity-60"
          >
            Paiement encaissé
          </button>
        )}
        {cancellable && (
          <button
            type="button"
            disabled={isPending}
            onClick={() => {
              if (
                window.confirm(
                  `Annuler la commande ${orderNumber} ? Les quantités seront remises en stock.`
                )
              ) {
                run(() => updateOrderStatusAction(orderId, 'cancelled'))
              }
            }}
            className="rounded-full px-4 py-2 text-sm font-semibold text-rose-700 transition hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 disabled:opacity-60"
          >
            Annuler
          </button>
        )}
      </div>
      {error && (
        <p role="alert" className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {error}
        </p>
      )}
    </div>
  )
}
