import { createClient } from '@/lib/supabase/server'

export async function getActiveProducts() {
  const supabase = await createClient()

  return supabase
    .from('products')
    .select('id, name, description, price, image_url, is_available, categories(name)')
    .order('name')
}
