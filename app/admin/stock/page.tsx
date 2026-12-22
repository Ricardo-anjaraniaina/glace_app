import { Suspense } from 'react'
import { requireAdminPage } from '@/lib/admin/auth'
import { getRecentStockMovements, getStockProducts } from '@/lib/data/admin'
import { PageTitle } from '../_components/Stats'
import { StockRow } from '../_components/StockRow'

const REASONS: Record<string, string> = {
  restock: 'Réapprovisionnement',
  adjustment: 'Ajustement',
  order: 'Commande',
  order_cancelled: 'Commande annulée',
}

async function StockContent() {
  const { supabase } = await requireAdminPage('/admin/stock')
  const [{ products, error }, movements] = await Promise.all([
    getStockProducts(supabase),
    getRecentStockMovements(supabase, 15),
  ])

  if (error) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700">
        Impossible de charger les produits : {error}
      </div>
    )
  }

  const tracked = products.filter((p) => p.stock !== null)
  const out = tracked.filter((p) => p.stock === 0).length
  const low = tracked.filter((p) => p.stock! > 0 && p.stock! <= p.threshold).length

  // Les produits à surveiller remontent en premier.
  const rank = (p: (typeof products)[number]) =>
    p.stock === null ? 3 : p.stock === 0 ? 0 : p.stock <= p.threshold ? 1 : 2
  const sorted = [...products].sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name, 'fr'))

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-3xl border border-border bg-surface p-5 shadow-sm">
          <p className="text-sm text-muted">En rupture</p>
          <p className="font-editorial mt-1 text-3xl font-semibold text-foreground">{out}</p>
        </div>
        <div className="rounded-3xl border border-border bg-surface p-5 shadow-sm">
          <p className="text-sm text-muted">Stock bas</p>
          <p className="font-editorial mt-1 text-3xl font-semibold text-foreground">{low}</p>
        </div>
        <div className="rounded-3xl border border-border bg-surface p-5 shadow-sm">
          <p className="text-sm text-muted">Produits suivis</p>
          <p className="font-editorial mt-1 text-3xl font-semibold text-foreground">
            {tracked.length}
            <span className="text-base font-normal text-muted"> / {products.length}</span>
          </p>
        </div>
      </div>

      <section className="rounded-3xl border border-border bg-surface p-5 shadow-sm sm:p-7">
        <h2 className="font-editorial text-xl font-semibold text-foreground">Produits</h2>
        <p className="mt-1 text-xs text-muted">
          Un produit « non suivi » (∞) se commande sans limite. Une fois suivi, il passe en
          rupture à 0 et la boutique empêche de dépasser le stock.
        </p>
        {sorted.length === 0 ? (
          <p className="mt-6 text-sm text-muted">Aucun produit dans le catalogue.</p>
        ) : (
          <ul className="mt-3 divide-y divide-border/70">
            {sorted.map((p) => (
              <StockRow
                key={p.id}
                id={p.id}
                name={p.name}
                category={p.category}
                price={p.price}
                stock={p.stock}
                threshold={p.threshold}
                isActive={p.isActive}
              />
            ))}
          </ul>
        )}
      </section>

      <section className="rounded-3xl border border-border bg-surface p-5 shadow-sm sm:p-7">
        <h2 className="font-editorial text-xl font-semibold text-foreground">Derniers mouvements</h2>
        {movements.length === 0 ? (
          <p className="mt-4 text-sm text-muted">Aucun mouvement enregistré.</p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm">
              <caption className="sr-only">Derniers mouvements de stock</caption>
              <thead className="text-left text-xs text-muted">
                <tr>
                  <th scope="col" className="py-2 pr-4 font-semibold">Date</th>
                  <th scope="col" className="py-2 pr-4 font-semibold">Produit</th>
                  <th scope="col" className="py-2 pr-4 font-semibold">Motif</th>
                  <th scope="col" className="py-2 pr-4 text-right font-semibold">Variation</th>
                  <th scope="col" className="py-2 text-right font-semibold">Stock après</th>
                </tr>
              </thead>
              <tbody>
                {movements.map((m) => (
                  <tr key={m.id} className="border-t border-border/70">
                    <td className="py-2 pr-4 whitespace-nowrap text-muted">
                      {new Date(m.createdAt).toLocaleString('fr-FR', {
                        timeZone: 'Indian/Antananarivo',
                        day: '2-digit',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>
                    <td className="py-2 pr-4 text-foreground">{m.productName}</td>
                    <td className="py-2 pr-4 text-muted">
                      {REASONS[m.reason] ?? m.reason}
                      {m.orderNumber && <span className="font-mono text-xs"> · {m.orderNumber}</span>}
                      {m.note && <span className="block text-xs">{m.note}</span>}
                    </td>
                    <td className={`py-2 pr-4 text-right font-semibold tabular-nums ${m.delta > 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                      {m.delta > 0 ? '+' : ''}{m.delta}
                    </td>
                    <td className="py-2 text-right tabular-nums text-foreground">{m.quantityAfter}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}

export default function AdminStockPage() {
  return (
    <div>
      <PageTitle title="Stock" subtitle="Quantités, seuils et mouvements des produits." />
      <Suspense
        fallback={
          <div className="space-y-4">
            <div className="h-24 animate-pulse rounded-3xl border border-border bg-surface" />
            <div className="h-96 animate-pulse rounded-3xl border border-border bg-surface" />
          </div>
        }
      >
        <StockContent />
      </Suspense>
    </div>
  )
}
