import { Suspense } from 'react'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import CancelOrderButton from './CancelOrderButton'

const STATUS_LABELS: Record<string, string> = {
  pending: 'En attente',
  confirmed: 'Confirmée',
  preparing: 'En préparation',
  ready: 'Prête',
  out_for_delivery: 'En livraison',
  completed: 'Terminée',
  cancelled: 'Annulée',
}

async function OrdersList() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/connexion?next=/commandes')
  }

  const { data: orders, error } = await supabase
    .from('orders')
    .select(
      'id, order_number, status, total_amount, created_at, order_items(id, product_name, unit_price, quantity, line_total), deliveries(delivery_method, status), payments(provider, status)'
    )
    .order('created_at', { ascending: false })

  if (error) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700">
        Erreur lors du chargement des commandes : {error.message}
      </div>
    )
  }

  if (!orders || orders.length === 0) {
    return (
      <div className="rounded-[2rem] border border-dashed border-border bg-surface p-12 text-center">
        <h2 className="font-editorial text-xl font-bold text-foreground">
          Aucune commande pour le moment
        </h2>
        <p className="mt-2 text-sm text-muted">
          Ajoutez des glaces à votre panier dans la boutique pour passer votre
          première commande.
        </p>
        <Link
          href="/boutique"
          className="mt-6 inline-flex rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary-bright"
        >
          Découvrir la boutique
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      {orders.map((order) => {
        const delivery = Array.isArray(order.deliveries)
          ? order.deliveries[0]
          : order.deliveries
        const payment = Array.isArray(order.payments)
          ? order.payments[0]
          : order.payments

        return (
          <article
            key={order.id}
            className="rounded-3xl border border-border bg-surface p-6 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
              <div>
                <p className="text-xs font-semibold text-muted">
                  Commande{' '}
                  <span className="font-mono font-bold text-foreground">
                    {order.order_number}
                  </span>
                </p>
                <p className="mt-0.5 text-xs text-muted">
                  {new Date(order.created_at).toLocaleDateString('fr-FR', {
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric',
                  })}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-accent/25 px-3 py-1 text-xs font-bold text-foreground">
                  {STATUS_LABELS[order.status] ?? order.status}
                </span>
                <span className="text-lg font-extrabold text-primary">
                  {order.total_amount.toLocaleString('fr-FR')} Ar
                </span>
              </div>
            </div>

            <ul className="mt-4 space-y-2 text-sm">
              {(order.order_items ?? []).map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between text-foreground"
                >
                  <span>
                    {item.quantity} × {item.product_name}
                  </span>
                  <span className="font-semibold text-muted">
                    {(item.line_total ?? item.unit_price * item.quantity).toLocaleString(
                      'fr-FR'
                    )}{' '}
                    Ar
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-4 border-t border-border/60 pt-3 text-xs text-muted">
              {delivery && (
                <span>
                  Mode :{' '}
                  <strong className="text-foreground">
                    {delivery.delivery_method === 'delivery'
                      ? 'Livraison'
                      : 'Retrait sur place'}
                  </strong>
                </span>
              )}
              {payment && (
                <span>
                  Paiement :{' '}
                  <strong className="text-foreground">
                    {payment.status === 'paid'
                      ? 'Réglé'
                      : 'À régler à la réception (espèces)'}
                  </strong>
                </span>
              )}
            </div>

            {order.status === 'pending' && (
              <CancelOrderButton orderId={order.id} />
            )}
          </article>
        )
      })}
    </div>
  )
}

export default function CommandesPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
            Espace client
          </p>
          <h1 className="font-editorial mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Mes commandes
          </h1>
        </div>
        <Link
          href="/boutique"
          className="text-sm font-semibold text-primary hover:underline"
        >
          ← Retour à la boutique
        </Link>
      </div>

      <Suspense
        fallback={
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="h-44 animate-pulse rounded-3xl border border-border bg-surface"
              />
            ))}
          </div>
        }
      >
        <OrdersList />
      </Suspense>
    </div>
  )
}
