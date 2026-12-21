import { createClient } from '@/lib/supabase/server'

export interface ShopCategory {
  id: string
  name: string
  slug: string
  description: string | null
}

export interface ShopProduct {
  id: string
  category_id: string
  name: string
  slug: string
  description: string | null
  price: number
  image_url: string | null
  is_available: boolean
  category: {
    id: string
    name: string
    slug: string
  } | null
}

export async function getActiveProducts() {
  const supabase = await createClient()

  return supabase
    .from('products')
    .select('id, name, description, price, image_url, is_available, categories(name)')
    .order('name')
}

export async function getShopCatalog(): Promise<{
  categories: ShopCategory[]
  products: ShopProduct[]
  error: string | null
}> {
  const supabase = await createClient()

  const [{ data: categories, error: catError }, { data: products, error: prodError }] =
    await Promise.all([
      supabase
        .from('categories')
        .select('id, name, slug, description')
        .eq('is_active', true)
        .order('name'),
      supabase
        .from('products')
        .select(
          'id, category_id, name, slug, description, price, image_url, is_available, categories(id, name, slug)'
        )
        .eq('is_active', true)
        .order('price', { ascending: true }),
    ])

  if (catError || prodError) {
    return {
      categories: [],
      products: [],
      error: catError?.message ?? prodError?.message ?? 'Erreur inconnue',
    }
  }

  const normalizedProducts: ShopProduct[] = (products ?? []).map((p) => {
    const rawCat = Array.isArray(p.categories) ? p.categories[0] : p.categories
    return {
      id: p.id,
      category_id: p.category_id,
      name: p.name,
      slug: p.slug,
      description: p.description,
      price: p.price,
      image_url: p.image_url,
      is_available: p.is_available,
      category: rawCat ?? null,
    }
  })

  return {
    categories: categories ?? [],
    products: normalizedProducts,
    error: null,
  }
}
