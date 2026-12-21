import { Suspense } from 'react'
import Link from 'next/link'
import { requireAdminPage } from '@/lib/admin/auth'
import { formatAr } from '@/lib/admin/labels'
import { getDashboardStats, getStockProducts } from '@/lib/data/admin'
import { RevenueChart } from './_components/RevenueChart'

const RANGES = [7, 14, 30] as const

function Delta({ current, previous }: { current: number; previous: number }) {
  if (previous === 0 && current === 0) return null
  if (previous === 0) {
    return <span className="text-xs text-muted">Nouveau sur la période</span>
  }
  const pct = Math.round(((current - previous) / previous) * 100)
  const up = pct >= 0
  return (
    <span
      className={`inline-flex items-center gap-1 text-xs font-semibold ${
        up ? 'text-emerald-700' : 'text-rose-700'
      }`}
    >
      <span aria-hidden="true">{up ? '▲' : '▼'}</span>
      {up ? '+' : ''}
      {pct} % <span className="font-normal text-muted">vs période précédente</span>
    </span>
  )
}

function Tile({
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

async function Dashboard({ searchParams }: { searchParams: Promise<{ jours?: string }> }) {
  const { jours } = await searchParams
  const days = (RANGES as readonly number[]).includes(Number(jours)) ? Number(jours) : 14

  const { supabase } = await requireAdminPage('/admin')
  const [stats, stock] = await Promise.all([
    getDashboardStats(supabase, days),
    getStockProducts(supabase),
  ])

  if (stats.error) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700">
        Impossible de charger les statistiques : {stats.error}
      </div>
    )
  }

  const tracked = stock.products.filter((p) => p.stock !== null)
  const outOfStock = tracked.filter((p) => p.stock === 0)
  const lowStock = tracked.filter((p) => p.stock! > 0 && p.stock! <= p.threshold)
  const alerts = [...outOfStock, ...lowStock].slice(0, 6)
  const maxQty = Math.max(1, ...stats.topProducts.map((p) => p.quantity))

  return (
    <div className="space-y-6">
      {/* Filtre de période : une rangée au-dessus du contenu */}
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Période">
        {RANGES.map((r) => (
          <Link
            key={r}
            href={r === 14 ? '/admin' : `/admin?jours=${r}`}
            aria-current={r === days ? 'true' : undefined}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-primary ${
              r === days
                ? 'bg-primary text-primary-foreground'
                : 'border border-border bg-surface text-foreground/75 hover:text-primary'
            }`}
          >
            {r} jours
          </Link>
        ))}
      </div>

      {/* Chiffre phare */}
      <div className="rounded-[2rem] bg-gradient-to-br from-primary to-[#0B2F63] p-7 text-primary-foreground shadow-lg shadow-primary/20 sm:p-9">
        <p className="text-sm text-blue-100">Chiffre d&apos;affaires — {days} derniers jours</p>
        <p className="font-editorial mt-1 text-5xl font-semibold sm:text-6xl">{formatAr(stats.revenue)}</p>
        <div className="mt-2 text-blue-100">
          {stats.previousRevenue === 0 && stats.revenue === 0 ? (
            <span className="text-xs">Aucune vente sur la période</span>
          ) : stats.previousRevenue === 0 ? (
            <span className="text-xs">Aucune vente sur la période précédente</span>
          ) : (
            <span className="text-xs font-semibold">
              {stats.revenue >= stats.previousRevenue ? '▲ +' : '▼ '}
              {Math.round(((stats.revenue - stats.previousRevenue) / stats.previousRevenue) * 100)} %{' '}
              <span className="font-normal">vs {formatAr(stats.previousRevenue)} sur la période précédente</span>
            </span>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Tile label="Commandes" value={String(stats.orders)}>
          <Delta current={stats.orders} previous={stats.previousOrders} />
        </Tile>
        <Tile label="Panier moyen" value={formatAr(stats.averageBasket)}>
          <span className="text-xs text-muted">{stats.cancelled} annulée{stats.cancelled > 1 ? 's' : ''} sur la période</span>
        </Tile>
        <Link
          href="/admin/commandes?statut=a-traiter"
          className="rounded-3xl border border-border bg-surface p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-primary"
        >
          <p className="text-sm text-muted">À traiter</p>
          <p className="font-editorial mt-1 text-3xl font-semibold text-foreground">{stats.toProcess}</p>
          <p className="mt-1.5 text-xs font-semibold text-primary">Voir les commandes →</p>
        </Link>
        <Tile label="À encaisser" value={formatAr(stats.pendingPayments)}>
          <span className="text-xs text-muted">Espèces à récupérer auprès des livreurs</span>
        </Tile>
      </div>

      <div className="rounded-3xl border border-border bg-surface p-5 shadow-sm sm:p-7">
        <h2 className="font-editorial text-xl font-semibold text-foreground">Ventes</h2>
        <div className="mt-4">
          <RevenueChart data={stats.daily} />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-3xl border border-border bg-surface p-5 shadow-sm sm:p-7">
          <h2 className="font-editorial text-xl font-semibold text-foreground">Produits les plus vendus</h2>
          <p className="mt-1 text-xs text-muted">Quantités vendues sur {days} jours</p>
          {stats.topProducts.length === 0 ? (
            <p className="mt-6 text-sm text-muted">Aucune vente sur la période.</p>
          ) : (
            <ol className="mt-5 space-y-4">
              {stats.topProducts.map((p) => (
                <li key={p.name} title={`${p.name} — ${formatAr(p.revenue)}`}>
                  <div className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="truncate text-foreground">{p.name}</span>
                    <span className="font-semibold text-foreground tabular-nums">{p.quantity}</span>
                  </div>
                  <div className="mt-1.5 h-2.5 rounded-full bg-primary/10">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${(p.quantity / maxQty) * 100}%` }}
                    />
                  </div>
                </li>
              ))}
            </ol>
          )}
        </section>

        <section className="rounded-3xl border border-border bg-surface p-5 shadow-sm sm:p-7">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-editorial text-xl font-semibold text-foreground">Alertes de stock</h2>
              <p className="mt-1 text-xs text-muted">
                {tracked.length} produit{tracked.length > 1 ? 's' : ''} suivi{tracked.length > 1 ? 's' : ''}
              </p>
            </div>
            <Link href="/admin/stock" className="text-sm font-semibold text-primary hover:underline">
              Gérer le stock →
            </Link>
          </div>
          {alerts.length === 0 ? (
            <p className="mt-6 text-sm text-muted">
              {tracked.length === 0
                ? 'Aucun stock suivi pour le moment. Activez le suivi depuis la page Stock.'
                : 'Aucune alerte : tous les stocks suivis sont au-dessus du seuil.'}
            </p>
          ) : (
            <ul className="mt-5 divide-y divide-border/70">
              {alerts.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                  <span className="truncate text-foreground">{p.name}</span>
                  <span
                    className={`shrink-0 rounded-full px-3 py-0.5 text-xs font-bold ${
                      p.stock === 0 ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-900'
                    }`}
                  >
                    {p.stock === 0 ? 'Rupture' : `Stock bas : ${p.stock}`}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}

export default function AdminDashboardPage(props: PageProps<'/admin'>) {
  return (
    <div className="mt-8">
      <Suspense
        fallback={
          <div className="space-y-4">
            <div className="h-40 animate-pulse rounded-[2rem] border border-border bg-surface" />
            <div className="h-72 animate-pulse rounded-3xl border border-border bg-surface" />
          </div>
        }
      >
        <Dashboard searchParams={props.searchParams} />
      </Suspense>
    </div>
  )
}
