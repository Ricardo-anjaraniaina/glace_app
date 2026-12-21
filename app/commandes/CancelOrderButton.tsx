'use client'

import { useState, useTransition } from 'react'
import { cancelOrderAction } from '@/app/actions/shop'

export default function CancelOrderButton({ orderId }: { orderId: string }) {
  const [pending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)

  return (
    <div className="mt-4 flex items-center gap-3">
      <button
        type="button"
        disabled={pending}
        onClick={() => {
          if (!window.confirm('Annuler cette commande ?')) return
          setError(null)
          startTransition(async () => {
            const result = await cancelOrderAction(orderId)
            if (!result.ok) setError(result.error ?? 'Annulation impossible.')
          })
        }}
        className="rounded-full border border-rose-300 px-4 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-50 disabled:opacity-50"
      >
        {pending ? 'Annulation…' : 'Annuler la commande'}
      </button>
      {error && <span className="text-xs text-rose-700">{error}</span>}
    </div>
  )
}
