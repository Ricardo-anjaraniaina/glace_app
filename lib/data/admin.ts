import type { createClient } from '@/lib/supabase/server'

type ServerClient = Awaited<ReturnType<typeof createClient>>

const TZ = 'Indian/Antananarivo'

/** Jour calendaire (AAAA-MM-JJ) dans le fuseau de Madagascar. */
export function dayKey(date: Date | string): string {
  return new Date(date).toLocaleDateString('sv-SE', { timeZone: TZ })
}

/** Bornes de la période : `days` jours calendaires, aujourd'hui inclus, et autant avant. */
function periodBounds(days: number) {
  const now = Date.now()
  const keyAgo = (n: number) => dayKey(new Date(now - n * 86_400_000))
  return {
    keys: Array.from({ length: days }, (_, i) => keyAgo(days - 1 - i)),
    // Madagascar est à UTC+3 toute l'année.
    previousStart: `${keyAgo(days * 2 - 1)}T00:00:00+03:00`,
  }
}

const PAGE = 1000 // plafond de lignes par requête de l'API Supabase

/** Lit toutes les pages : au-delà de 1000 lignes, l'API tronque sans erreur. */
async function fetchAll<T>(
  page: (
    from: number,
    to: number
  ) => PromiseLike<{ data: unknown; error: { message: string } | null }>
): Promise<{ data: T[]; error: string | null }> {
  const rows: T[] = []
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await page(from, from + PAGE - 1)
    if (error) return { data: [], error: error.message }
    const batch = (data ?? []) as T[]
    rows.push(...batch)
    if (batch.length < PAGE) return { data: rows, error: null }
  }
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
  const { keys, previousStart } = periodBounds(days)

  const [ordersRes, toProcessRes, pendingPayRes] = await Promise.all([
    fetchAll<RawOrder>((from, to) =>
      supabase
        .from('orders')
        .select(
          'status, total_amount, created_at, order_items(product_name, quantity, line_total)'
        )
        .gte('created_at', previousStart)
        .order('created_at', { ascending: true })
        .order('id')
        .range(from, to)
    ),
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
    error: ordersRes.error,
  }
  if (ordersRes.error) return empty

  const orders = ordersRes.data
  const startKey = keys[0]

  // Une ligne par jour, y compris les jours sans vente.
  const daily = new Map<string, DailyPoint>()
  for (const key of keys) {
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

export interface Breakdown {
  key: string
  value: number
}

export interface DetailedStats {
  revenue: number
  previousRevenue: number
  orders: number
  previousOrders: number
  cancelled: number
  customers: number
  repeatCustomers: number
  byCategory: Breakdown[]
  byProduct: Breakdown[]
  byWeekday: Breakdown[]
  byDaypart: Breakdown[]
  byProvider: Breakdown[]
  byDelivery: Breakdown[]
  byStatus: Breakdown[]
  topCustomers: { id: string; name: string; revenue: number }[]
  error: string | null
}

type Rel<T> = T | T[] | null
const one = <T,>(v: Rel<T>): T | null => (Array.isArray(v) ? (v[0] ?? null) : v)

interface RawDetailedOrder {
  user_id: string
  status: string
  total_amount: number
  created_at: string
  profiles: Rel<{ full_name: string | null }>
  payments: Rel<{ provider: string }>
  deliveries: Rel<{ delivery_method: string }>
  order_items:
    | {
        product_name: string
        line_total: number
        products: Rel<{ categories: Rel<{ name: string }> }>
      }[]
    | null
}

const WEEKDAYS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche']
const DAYPARTS = [
  'Matin (6 h – 11 h)',
  'Midi (11 h – 14 h)',
  'Après-midi (14 h – 18 h)',
  'Soir (18 h – 22 h)',
  'Nuit (22 h – 6 h)',
]
const STATUS_ORDER = [
  'pending',
  'confirmed',
  'preparing',
  'ready',
  'out_for_delivery',
  'completed',
  'cancelled',
]

function daypart(hour: number): string {
  if (hour >= 6 && hour < 11) return DAYPARTS[0]
  if (hour >= 11 && hour < 14) return DAYPARTS[1]
  if (hour >= 14 && hour < 18) return DAYPARTS[2]
  if (hour >= 18 && hour < 22) return DAYPARTS[3]
  return DAYPARTS[4]
}

const add = (map: Map<string, number>, key: string, value: number) =>
  map.set(key, (map.get(key) ?? 0) + value)

const ranked = (map: Map<string, number>): Breakdown[] =>
  [...map].map(([key, value]) => ({ key, value })).sort((a, b) => b.value - a.value)

const ordered = (map: Map<string, number>, keys: string[]): Breakdown[] =>
  keys.map((key) => ({ key, value: map.get(key) ?? 0 }))

export async function getDetailedStats(
  supabase: ServerClient,
  days: number
): Promise<DetailedStats> {
  const { keys, previousStart } = periodBounds(days)
  const { data: orders, error } = await fetchAll<RawDetailedOrder>((from, to) =>
    supabase
      .from('orders')
      .select(
        'user_id, status, total_amount, created_at, profiles(full_name), payments(provider), deliveries(delivery_method), order_items(product_name, line_total, products(categories(name)))'
      )
      .gte('created_at', previousStart)
      .order('created_at', { ascending: true })
      .order('id')
      .range(from, to)
  )

  let revenue = 0
  let previousRevenue = 0
  let count = 0
  let previousOrders = 0
  let cancelled = 0
  const category = new Map<string, number>()
  const product = new Map<string, number>()
  const weekday = new Map<string, number>()
  const parts = new Map<string, number>()
  const provider = new Map<string, number>()
  const delivery = new Map<string, number>()
  const status = new Map<string, number>()
  const customers = new Map<string, { name: string; revenue: number; orders: number }>()

  for (const order of orders) {
    const isCurrent = dayKey(order.created_at) >= keys[0]
    if (isCurrent) add(status, order.status, 1)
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

    // Décalage fixe UTC+3, puis lecture en UTC : heure locale de Madagascar.
    const local = new Date(new Date(order.created_at).getTime() + 3 * 3_600_000)
    add(weekday, WEEKDAYS[(local.getUTCDay() + 6) % 7], 1)
    add(parts, daypart(local.getUTCHours()), 1)

    const payment = one(order.payments)
    if (payment) add(provider, payment.provider, 1)
    const shipping = one(order.deliveries)
    if (shipping) add(delivery, shipping.delivery_method, 1)

    for (const item of order.order_items ?? []) {
      add(product, item.product_name, item.line_total)
      const cat = one(one(item.products)?.categories ?? null)
      add(category, cat?.name ?? 'Sans catégorie', item.line_total)
    }

    const customer = customers.get(order.user_id) ?? {
      name: one(order.profiles)?.full_name?.trim() || 'Client sans nom',
      revenue: 0,
      orders: 0,
    }
    customer.revenue += order.total_amount
    customer.orders++
    customers.set(order.user_id, customer)
  }

  return {
    revenue,
    previousRevenue,
    orders: count,
    previousOrders,
    cancelled,
    customers: customers.size,
    repeatCustomers: [...customers.values()].filter((c) => c.orders > 1).length,
    byCategory: ranked(category),
    byProduct: ranked(product).slice(0, 8),
    byWeekday: ordered(weekday, WEEKDAYS),
    byDaypart: ordered(parts, DAYPARTS),
    byProvider: ranked(provider),
    byDelivery: ranked(delivery),
    byStatus: ordered(status, STATUS_ORDER),
    topCustomers: [...customers]
      .map(([id, c]) => ({ id, name: c.name, revenue: c.revenue }))
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 8),
    error,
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
