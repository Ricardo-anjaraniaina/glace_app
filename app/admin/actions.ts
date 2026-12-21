'use server'

import { revalidatePath } from 'next/cache'
import { requireAdminAction } from '@/lib/admin/auth'
import { nextStatuses } from '@/lib/admin/labels'

export interface AdminActionResult {
  ok: boolean
  error?: string
}

function refresh() {
  revalidatePath('/admin', 'layout')
  revalidatePath('/boutique')
}

/** Fait avancer une commande d'une étape, ou l'annule. */
export async function updateOrderStatusAction(
  orderId: string,
  target: string
): Promise<AdminActionResult> {
  const auth = await requireAdminAction()
  if (!auth.ok) return auth

  const { data: order, error: readError } = await auth.supabase
    .from('orders')
    .select('id, status, deliveries(delivery_method)')
    .eq('id', orderId)
    .maybeSingle()

  if (readError || !order) {
    return { ok: false, error: 'Commande introuvable.' }
  }

  const delivery = Array.isArray(order.deliveries)
    ? order.deliveries[0]
    : order.deliveries
  const { next, cancellable } = nextStatuses(
    order.status,
    delivery?.delivery_method ?? null
  )

  const allowed = target === 'cancelled' ? cancellable : target === next
  if (!allowed) {
    return { ok: false, error: 'Changement de statut non autorisé.' }
  }

  const { error } = await auth.supabase
    .from('orders')
    .update({ status: target })
    .eq('id', orderId)
    .eq('status', order.status) // évite d'écraser un changement concurrent

  if (error) return { ok: false, error: error.message }

  // Paiement à la réception : une commande terminée a été réglée au livreur.
  if (target === 'completed') {
    await auth.supabase
      .from('payments')
      .update({ status: 'paid', paid_at: new Date().toISOString() })
      .eq('order_id', orderId)
      .eq('status', 'pending')
  }

  // Une commande annulée n'est plus à encaisser.
  if (target === 'cancelled') {
    await auth.supabase
      .from('payments')
      .update({ status: 'failed' })
      .eq('order_id', orderId)
      .eq('status', 'pending')
  }

  refresh()
  return { ok: true }
}

export async function markPaymentPaidAction(
  paymentId: string
): Promise<AdminActionResult> {
  const auth = await requireAdminAction()
  if (!auth.ok) return auth

  const { error } = await auth.supabase
    .from('payments')
    .update({ status: 'paid', paid_at: new Date().toISOString() })
    .eq('id', paymentId)
    .eq('status', 'pending')

  if (error) return { ok: false, error: error.message }

  refresh()
  return { ok: true }
}

export async function adjustStockAction(
  productId: string,
  delta: number,
  reason: 'restock' | 'adjustment',
  note: string
): Promise<AdminActionResult> {
  const auth = await requireAdminAction()
  if (!auth.ok) return auth

  if (!Number.isInteger(delta) || delta === 0 || Math.abs(delta) > 100000) {
    return { ok: false, error: 'Quantité invalide.' }
  }

  const { error } = await auth.supabase.rpc('admin_adjust_stock', {
    p_product_id: productId,
    p_delta: delta,
    p_reason: reason,
    p_note: note.slice(0, 200),
  })

  if (error) return { ok: false, error: error.message }

  refresh()
  return { ok: true }
}

/** quantity = null : arrête le suivi du stock (produit illimité). */
export async function setStockAction(
  productId: string,
  quantity: number | null,
  note: string
): Promise<AdminActionResult> {
  const auth = await requireAdminAction()
  if (!auth.ok) return auth

  if (
    quantity !== null &&
    (!Number.isInteger(quantity) || quantity < 0 || quantity > 1000000)
  ) {
    return { ok: false, error: 'Quantité invalide.' }
  }

  const { error } = await auth.supabase.rpc('admin_set_stock', {
    p_product_id: productId,
    p_quantity: quantity,
    p_note: note.slice(0, 200),
  })

  if (error) return { ok: false, error: error.message }

  refresh()
  return { ok: true }
}

export async function setLowStockThresholdAction(
  productId: string,
  threshold: number
): Promise<AdminActionResult> {
  const auth = await requireAdminAction()
  if (!auth.ok) return auth

  if (!Number.isInteger(threshold) || threshold < 0 || threshold > 100000) {
    return { ok: false, error: 'Seuil invalide.' }
  }

  const { error } = await auth.supabase
    .from('products')
    .update({ low_stock_threshold: threshold })
    .eq('id', productId)

  if (error) return { ok: false, error: error.message }

  refresh()
  return { ok: true }
}
