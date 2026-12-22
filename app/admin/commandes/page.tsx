import { Suspense } from 'react'
import Link from 'next/link'
import { requireAdminPage } from '@/lib/admin/auth'
import {
  ORDER_STATUS_LABELS,
  PAYMENT_PROVIDER_LABELS,
  PAYMENT_STATUS_LABELS,
  formatAr,
  nextStatuses,
} from '@/lib/admin/labels'
import { OrderActions } from '../_components/OrderActions'
import { PageTitle } from '../_components/Stats'

const PAGE_SIZE = 40
const TO_PROCESS = ['pending', 'confirmed', 'preparing']

const FILTERS: { key: string; label: string; statuses: string[] | null }[] = [
  { key: 'tout', label: 'Toutes', statuses: null },
  { key: 'a-traiter', label: 'À traiter', statuses: TO_PROCESS },
  { key: 'pending', label: 'En attente', statuses: ['pending'] },
  { key: 'ready', label: 'Prêtes / en livraison', statuses: ['ready', 'out_for_delivery'] },
  { key: 'completed', label: 'Terminées', statuses: ['completed'] },
  { key: 'cancelled', label: 'Annulées', statuses: ['cancelled'] },
]

const STATUS_STYLE: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-900',
  confirmed: 'bg-sky-100 text-sky-900',
  preparing: 'bg-sky-100 text-sky-900',
  ready: 'bg-indigo-100 text-indigo-900',
  out_for_delivery: 'bg-indigo-100 text-indigo-900',
  completed: 'bg-emerald-100 text-emerald-900',
  cancelled: 'bg-rose-100 text-rose-900',
}

type Rel<T> = T | T[] | null
const one = <T,>(v: Rel<T>): T | null => (Array.isArray(v) ? (v[0] ?? null) : v)

async function OrdersList({ searchParams }: { searchParams: Promise<{ statut?: string; q?: string }> }) {
  const { statut, q } = await searchParams
  const filter = FILTERS.find((f) => f.key === statut) ?? FILTERS[1]
  const search = (q ?? '').trim().slice(0, 40)

  const { supabase } = await requireAdminPage('/admin/commandes')

  let query = supabase
    .from('orders')
    .select(
      'id, order_number, status, total_amount, created_at, notes, profiles(full_name, phone), order_items(id, product_name, quantity, line_total), deliveries(delivery_method, recipient_name, recipient_phone, address_line, city), payments(id, provider, status)'
    )
    .order('created_at', { ascending: filter.key === 'a-traiter' })
    .limit(PAGE_SIZE)

  if (filter.statuses) query = query.in('status', filter.statuses)
  if (search) query = query.ilike('order_number', `%${search.replace(/[%_,]/g, '')}%`)

  const [{ data: orders, error }, { data: allStatuses }] = await Promise.all([
    query,
    supabase.from('orders').select('status').limit(5000),
  ])

  const counts = new Map<string, number>()
  for (const row of allStatuses ?? []) counts.set(row.status, (counts.get(row.status) ?? 0) + 1)
  const countFor = (f: (typeof FILTERS)[number]) =>
    f.statuses ? f.statuses.reduce((s, st) => s + (counts.get(st) ?? 0), 0) : (allStatuses?.length ?? 0)

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrer par statut">
          {FILTERS.map((f) => {
            const active = f.key === filter.key
            return (
              <Link
                key={f.key}
                href={`/admin/commandes?statut=${f.key}${search ? `&q=${encodeURIComponent(search)}` : ''}`}
                aria-current={active ? 'true' : undefined}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-primary ${
                  active
                    ? 'bg-primary text-primary-foreground'
                    : 'border border-border bg-surface text-foreground/75 hover:text-primary'
                }`}
              >
                {f.label}
                <span
                  className={`rounded-full px-1.5 text-xs tabular-nums ${
                    active ? 'bg-white/20' : 'bg-background'
                  }`}
                >
                  {countFor(f)}
                </span>
              </Link>
            )
          })}
        </div>

        <form action="/admin/commandes" className="flex gap-2">
          <input type="hidden" name="statut" value={filter.key} />
          <label className="sr-only" htmlFor="q">Rechercher un numéro de commande</label>
          <input
            id="q"
            name="q"
            defaultValue={search}
            placeholder="N° CMD-…"
            className="w-40 rounded-full border border-border bg-surface px-4 py-1.5 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
          />
          <button className="rounded-full border border-border bg-surface px-4 py-1.5 text-sm font-semibold text-primary transition hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-primary">
            Chercher
          </button>
        </form>
      </div>

      {error && (
        <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700">
          Erreur lors du chargement des commandes : {error.message}
        </div>
      )}

      {!error && (!orders || orders.length === 0) && (
        <div className="mt-6 rounded-[2rem] border border-dashed border-border bg-surface p-12 text-center">
          <p className="font-editorial text-xl font-semibold text-foreground">Aucune commande ici</p>
          <p className="mt-2 text-sm text-muted">Aucune commande ne correspond à ce filtre.</p>
        </div>
      )}

      <div className="mt-6 space-y-4">
        {(orders ?? []).map((order) => {
          const profile = one(order.profiles as Rel<{ full_name: string | null; phone: string | null }>)
          const delivery = one(
            order.deliveries as Rel<{
              delivery_method: string
              recipient_name: string
              recipient_phone: string
              address_line: string | null
              city: string | null
            }>
          )
          const payment = one(order.payments as Rel<{ id: string; provider: string; status: string }>)
          const { next, cancellable } = nextStatuses(order.status, delivery?.delivery_method ?? null)
          const items = (order.order_items ?? []) as {
            id: string
            product_name: string
            quantity: number
            line_total: number
          }[]

          return (
            <article key={order.id} className="rounded-3xl border border-border bg-surface p-5 shadow-sm sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-sm font-bold text-foreground">{order.order_number}</p>
                  <p className="mt-0.5 text-xs text-muted">
                    {new Date(order.created_at).toLocaleString('fr-FR', {
                      timeZone: 'Indian/Antananarivo',
                      day: '2-digit',
                      month: 'long',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${STATUS_STYLE[order.status] ?? 'bg-background'}`}>
                    {ORDER_STATUS_LABELS[order.status] ?? order.status}
                  </span>
                  <span className="text-lg font-bold text-primary tabular-nums">{formatAr(order.total_amount)}</span>
                </div>
              </div>

              <div className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-muted uppercase">Client</p>
                  <p className="mt-1 font-semibold text-foreground">
                    {delivery?.recipient_name ?? profile?.full_name ?? '—'}
                  </p>
                  <p className="text-muted">{delivery?.recipient_phone ?? profile?.phone ?? ''}</p>
                  <p className="mt-1 text-muted">
                    {delivery?.delivery_method === 'delivery'
                      ? `Livraison : ${[delivery.address_line, delivery.city].filter(Boolean).join(', ')}`
                      : 'Retrait sur place'}
                  </p>
                  {payment && (
                    <p className="mt-1 text-muted">
                      {PAYMENT_PROVIDER_LABELS[payment.provider] ?? payment.provider} —{' '}
                      <span className={payment.status === 'paid' ? 'font-semibold text-emerald-700' : 'font-semibold text-foreground'}>
                        {PAYMENT_STATUS_LABELS[payment.status] ?? payment.status}
                      </span>
                    </p>
                  )}
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wider text-muted uppercase">Articles</p>
                  <ul className="mt-1 space-y-1">
                    {items.map((it) => (
                      <li key={it.id} className="flex justify-between gap-3">
                        <span className="text-foreground">{it.quantity} × {it.product_name}</span>
                        <span className="text-muted tabular-nums">{formatAr(it.line_total)}</span>
                      </li>
                    ))}
                  </ul>
                  {order.notes && (
                    <p className="mt-2 rounded-xl bg-background px-3 py-2 text-xs text-muted">Note : {order.notes}</p>
                  )}
                </div>
              </div>

              <OrderActions
                orderId={order.id}
                orderNumber={order.order_number}
                nextStatus={next}
                cancellable={cancellable}
                pendingPaymentId={
                  payment?.status === 'pending' && order.status !== 'cancelled' ? payment.id : null
                }
              />
            </article>
          )
        })}
      </div>

      {orders && orders.length === PAGE_SIZE && (
        <p className="mt-6 text-center text-xs text-muted">
          Affichage des {PAGE_SIZE} commandes les plus {filter.key === 'a-traiter' ? 'anciennes' : 'récentes'}. Affinez avec les filtres ou la recherche.
        </p>
      )}
    </div>
  )
}

export default function AdminOrdersPage(props: PageProps<'/admin/commandes'>) {
  return (
    <div>
      <PageTitle title="Commandes" subtitle="Suivre, faire avancer et encaisser les commandes." />
      <Suspense
        fallback={
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-48 animate-pulse rounded-3xl border border-border bg-surface" />
            ))}
          </div>
        }
      >
        <OrdersList searchParams={props.searchParams} />
      </Suspense>
    </div>
  )
}
