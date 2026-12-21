import type { createClient } from '@/lib/supabase/server'

type ServerClient = Awaited<ReturnType<typeof createClient>>

const TZ = 'Indian/Antananarivo'

/** Jour calendaire (AAAA-MM-JJ) dans le fuseau de Madagascar. */
export function dayKey(date: Date | string): string {
  return new Date(date).toLocaleDateString('sv-SE', { timeZone: TZ })
}

export interface DailyPoint {
  day: string // AAAA-MM-JJ
  revenue: number
  orders: number
}

export interface TopProduct {
  name: string
  quantity: number
  revenue: number
}

export interface DashboardStats {
  days: number
  revenue: number
  previousRevenue: number
  orders: number
  previousOrders: number
  averageBasket: number
  cancelled: number
  daily: DailyPoint[]
  topProducts: TopProduct[]
  toProcess: number
  pendingPayments: number
  error: string | null
}

interface RawOrder {
  status: string
  total_amount: number
  created_at: string
  order_items: { product_name: string; quantity: number; line_total: number }[] | null
}

export async function getDashboardStats(
  supabase: ServerClient,
  days: number
): Promise<DashboardStats> {
  const now = new Date()
  const since = new Date(now.getTime() - days * 2 * 86_400_000)

  const [ordersRes, toProcessRes, pendingPayRes] = await Promise.all([
    supabase
      .from('orders')
      .select(
        'status, total_amount, created_at, order_items(product_name, quantity, line_total)'
      )
      .gte('created_at', since.toISOString())
      .order('created_at', { ascending: true })
      .limit(5000),
    supabase
      .from('orders')
      .select('id', { count: 'exact', head: true })
      .in('status', ['pending', 'confirmed', 'preparing']),
    supabase
      .from('payments')
      .select('amount, orders!inner(status)')
      .eq('status', 'pending')
      .neq('orders.status', 'cancelled'),
  ])

  const empty: DashboardStats = {
    days,
    revenue: 0,
    previousRevenue: 0,
    orders: 0,
    previousOrders: 0,
    averageBasket: 0,
    cancelled: 0,
    daily: [],
    topProducts: [],
    toProcess: toProcessRes.count ?? 0,
    pendingPayments: 0,
    error: ordersRes.error?.message ?? null,
  }
  if (ordersRes.error) return empty

  const orders = (ordersRes.data ?? []) as unknown as RawOrder[]
  const currentStart = new Date(now.getTime() - days * 86_400_000)
  const startKey = dayKey(currentStart)

  // Une ligne par jour, y compris les jours sans vente.
  const daily = new Map<string, DailyPoint>()
  for (let i = days - 1; i >= 0; i--) {
    const key = dayKey(new Date(now.getTime() - i * 86_400_000))
    daily.set(key, { day: key, revenue: 0, orders: 0 })
  }

  let revenue = 0
  let count = 0
  let cancelled = 0
  let previousRevenue = 0
  let previousOrders = 0
  const products = new Map<string, TopProduct>()

  for (const order of orders) {
    const key = dayKey(order.created_at)
    const isCurrent = key >= startKey
    if (order.status === 'cancelled') {
      if (isCurrent) cancelled++
      continue
    }
    if (!isCurrent) {
      previousRevenue += order.total_amount
      previousOrders++
      continue
    }
    revenue += order.total_amount
    count++
    const point = daily.get(key)
    if (point) {
      point.revenue += order.total_amount
      point.orders++
    }
    for (const item of order.order_items ?? []) {
      const entry = products.get(item.product_name) ?? {
        name: item.product_name,
        quantity: 0,
        revenue: 0,
      }
      entry.quantity += item.quantity
      entry.revenue += item.line_total
      products.set(item.product_name, entry)
    }
  }

  const pendingPayments = (
    (pendingPayRes.data ?? []) as unknown as { amount: number }[]
  ).reduce((sum, p) => sum + p.amount, 0)

  return {
    days,
    revenue,
    previousRevenue,
    orders: count,
    previousOrders,
    averageBasket: count > 0 ? revenue / count : 0,
    cancelled,
    daily: [...daily.values()],
    topProducts: [...products.values()]
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 5),
    toProcess: toProcessRes.count ?? 0,
    pendingPayments,
    error: null,
  }
}

export interface StockProduct {
  id: string
  name: string
  category: string | null
  price: number
  stock: number | null
  threshold: number
  isActive: boolean
  isAvailable: boolean
}

export async function getStockProducts(
  supabase: ServerClient
): Promise<{ products: StockProduct[]; error: string | null }> {
  const { data, error } = await supabase
    .from('products')
    .select(
      'id, name, price, stock_quantity, low_stock_threshold, is_active, is_available, categories(name)'
    )
    .order('name')

  if (error) return { products: [], error: error.message }

  const products = (data ?? []).map((p) => {
    const cat = Array.isArray(p.categories) ? p.categories[0] : p.categories
    return {
      id: p.id,
      name: p.name,
      category: cat?.name ?? null,
      price: p.price,
      stock: p.stock_quantity as number | null,
      threshold: p.low_stock_threshold as number,
      isActive: p.is_active,
      isAvailable: p.is_available,
    }
  })

  return { products, error: null }
}

export interface StockMovement {
  id: string
  productName: string
  delta: number
  quantityAfter: number
  reason: string
  note: string | null
  createdAt: string
  orderNumber: string | null
}

export async function getRecentStockMovements(
  supabase: ServerClient,
  limit = 15
): Promise<StockMovement[]> {
  const { data } = await supabase
    .from('stock_movements')
    .select(
      'id, delta, quantity_after, reason, note, created_at, products(name), orders(order_number)'
    )
    .order('created_at', { ascending: false })
    .limit(limit)

  return (data ?? []).map((m) => {
    const product = Array.isArray(m.products) ? m.products[0] : m.products
    const order = Array.isArray(m.orders) ? m.orders[0] : m.orders
    return {
      id: m.id,
      productName: product?.name ?? 'Produit supprimé',
      delta: m.delta,
      quantityAfter: m.quantity_after,
      reason: m.reason,
      note: m.note,
      createdAt: m.created_at,
      orderNumber: order?.order_number ?? null,
    }
  })
}
