import { Suspense } from 'react'
import { requireAdminPage } from '@/lib/admin/auth'
import { ORDER_STATUS_LABELS, PAYMENT_PROVIDER_LABELS, formatAr } from '@/lib/admin/labels'
import { getDetailedStats } from '@/lib/data/admin'
import { BarList, Delta, PageTitle, PeriodFilter, Tile } from '../_components/Stats'

const RANGES = [7, 30, 90] as const
const DEFAULT_RANGE = 30

const DELIVERY_LABELS: Record<string, string> = {
  pickup: 'Retrait sur place',
  delivery: 'Livraison',
}

async function Statistics({ searchParams }: { searchParams: PageProps<'/admin/statistiques'>['searchParams'] }) {
  const { jours } = await searchParams
  const days = (RANGES as readonly number[]).includes(Number(jours)) ? Number(jours) : DEFAULT_RANGE

  const { supabase } = await requireAdminPage('/admin/statistiques')
  const stats = await getDetailedStats(supabase, days)

  if (stats.error) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700">
        Impossible de charger les statistiques : {stats.error}
      </div>
    )
  }

  const placed = stats.orders + stats.cancelled
  const cancelRate = placed > 0 ? Math.round((stats.cancelled / placed) * 100) : 0
  const labelled = (items: { key: string; value: number }[], labels: Record<string, string>) =>
    items.map((i) => ({ ...i, label: labels[i.key] ?? i.key }))

  return (
    <div className="space-y-6">
      <PeriodFilter
        path="/admin/statistiques"
        ranges={RANGES}
        current={days}
        defaultRange={DEFAULT_RANGE}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Tile label="Chiffre d'affaires" value={formatAr(stats.revenue)}>
          <Delta current={stats.revenue} previous={stats.previousRevenue} />
        </Tile>
        <Tile label="Commandes" value={String(stats.orders)}>
          <Delta current={stats.orders} previous={stats.previousOrders} />
        </Tile>
        <Tile label="Clients" value={String(stats.customers)}>
          <span className="text-xs text-muted">
            dont {stats.repeatCustomers} avec plusieurs commandes
          </span>
        </Tile>
        <Tile label="Taux d'annulation" value={`${cancelRate} %`}>
          <span className="text-xs text-muted">
            {stats.cancelled} sur {placed} commande{placed > 1 ? 's' : ''}
          </span>
        </Tile>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <BarList
          title="Ventes par catégorie"
          subtitle="Chiffre d'affaires des articles vendus"
          items={labelled(stats.byCategory, {})}
          format={formatAr}
        />
        <BarList
          title="Produits qui rapportent le plus"
          subtitle="Chiffre d'affaires, 8 premiers produits"
          items={labelled(stats.byProduct, {})}
          format={formatAr}
        />
        <BarList
          title="Jours de la semaine"
          subtitle="Nombre de commandes"
          items={labelled(stats.byWeekday, {})}
        />
        <BarList
          title="Moments de la journée"
          subtitle="Nombre de commandes, heure de Madagascar"
          items={labelled(stats.byDaypart, {})}
        />
        <BarList
          title="Moyens de paiement"
          subtitle="Nombre de commandes par moyen choisi"
          items={labelled(stats.byProvider, PAYMENT_PROVIDER_LABELS)}
        />
        <BarList
          title="Livraison ou retrait"
          subtitle="Nombre de commandes"
          items={labelled(stats.byDelivery, DELIVERY_LABELS)}
        />
        <BarList
          title="Statut des commandes"
          subtitle="Toutes les commandes de la période, annulées comprises"
          items={labelled(stats.byStatus, ORDER_STATUS_LABELS)}
        />
        <BarList
          title="Meilleurs clients"
          subtitle="Montant commandé, 8 premiers clients"
          items={stats.topCustomers.map((c) => ({ key: c.id, label: c.name, value: c.revenue }))}
          format={formatAr}
        />
      </div>
      <p className="text-xs text-muted">
        Sauf mention contraire, les commandes annulées ne sont pas comptées.
      </p>
    </div>
  )
}

export default function AdminStatisticsPage(props: PageProps<'/admin/statistiques'>) {
  return (
    <>
      <PageTitle title="Statistiques" subtitle="Ce qui se vend, quand et à qui." />
      <Suspense
        fallback={
          <div className="space-y-4">
            <div className="h-28 animate-pulse rounded-3xl border border-border bg-surface" />
            <div className="h-96 animate-pulse rounded-3xl border border-border bg-surface" />
          </div>
        }
      >
        <Statistics searchParams={props.searchParams} />
      </Suspense>
    </>
  )
}
