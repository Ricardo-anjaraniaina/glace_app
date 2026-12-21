'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

export interface CartProductSnapshot {
  productId: string
  name: string
  price: number
  imageUrl: string | null
  categoryName: string | null
  isAvailable: boolean
  quantity: number
}

export interface PlaceOrderInput {
  deliveryMethod: 'pickup' | 'delivery'
  recipientName: string
  recipientPhone: string
  addressLine: string
  city: string
  notes: string
  paymentProvider: 'cash' | 'mvola' | 'orange_money' | 'airtel_money' | 'card'
}

export interface ActionResult<T = undefined> {
  ok: boolean
  error?: string
  data?: T
}

async function getOrCreateUserCartId(
  supabase: Awaited<ReturnType<typeof createClient>>,
  userId: string
): Promise<{ cartId: string | null; error?: string }> {
  const { data: existingCart, error: selectError } = await supabase
    .from('carts')
    .select('id')
    .eq('user_id', userId)
    .maybeSingle()

  if (selectError) {
    return { cartId: null, error: selectError.message }
  }

  if (existingCart) {
    return { cartId: existingCart.id }
  }

  const { data: createdCart, error: insertError } = await supabase
    .from('carts')
    .insert({ user_id: userId })
    .select('id')
    .single()

  if (insertError) {
    return { cartId: null, error: insertError.message }
  }

  return { cartId: createdCart.id }
}

export async function getServerCartAction(): Promise<
  ActionResult<CartProductSnapshot[]>
> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { ok: true, data: [] }
  }

  const { data: cart } = await supabase
    .from('carts')
    .select('id')
    .eq('user_id', user.id)
    .maybeSingle()

  if (!cart) {
    return { ok: true, data: [] }
  }

  const { data: items, error } = await supabase
    .from('cart_items')
    .select(
      'quantity, products(id, name, price, image_url, is_available, categories(name))'
    )
    .eq('cart_id', cart.id)
    .order('created_at', { ascending: true })

  if (error) {
    return { ok: false, error: error.message }
  }

  const snapshots: CartProductSnapshot[] = (items ?? [])
    .map((row) => {
      const product = Array.isArray(row.products)
        ? row.products[0]
        : row.products
      if (!product) return null

      const cat = Array.isArray(product.categories)
        ? product.categories[0]
        : product.categories

      return {
        productId: product.id,
        name: product.name,
        price: product.price,
        imageUrl: product.image_url,
        categoryName: cat?.name ?? null,
        isAvailable: product.is_available,
        quantity: row.quantity,
      }
    })
    .filter((item): item is CartProductSnapshot => item !== null)

  return { ok: true, data: snapshots }
}

export async function addToCartAction(
  productId: string,
  quantity = 1
): Promise<ActionResult> {
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
    return { ok: false, error: 'Quantité invalide.' }
  }

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { ok: false, error: 'Connexion requise.' }
  }

  const { data: product } = await supabase
    .from('products')
    .select('id, is_available, is_active')
    .eq('id', productId)
    .maybeSingle()

  if (!product || !product.is_active || !product.is_available) {
    return { ok: false, error: 'Ce produit n’est plus disponible.' }
  }

  const { cartId, error: cartError } = await getOrCreateUserCartId(
    supabase,
    user.id
  )
  if (!cartId) {
    return { ok: false, error: cartError ?? 'Impossible de créer le panier.' }
  }

  const { data: existingItem } = await supabase
    .from('cart_items')
    .select('id, quantity')
    .eq('cart_id', cartId)
    .eq('product_id', productId)
    .maybeSingle()

  if (existingItem) {
    const { error: updateError } = await supabase
      .from('cart_items')
      .update({ quantity: Math.min(existingItem.quantity + quantity, 99) })
      .eq('id', existingItem.id)

    if (updateError) {
      return { ok: false, error: updateError.message }
    }
  } else {
    const { error: insertError } = await supabase
      .from('cart_items')
      .insert({ cart_id: cartId, product_id: productId, quantity })

    if (insertError) {
      return { ok: false, error: insertError.message }
    }
  }

  revalidatePath('/panier')
  return { ok: true }
}

export async function updateCartItemQuantityAction(
  productId: string,
  quantity: number
): Promise<ActionResult> {
  if (!Number.isInteger(quantity)) {
    return { ok: false, error: 'Quantité invalide.' }
  }

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { ok: false, error: 'Connexion requise.' }
  }

  const { data: cart } = await supabase
    .from('carts')
    .select('id')
    .eq('user_id', user.id)
    .maybeSingle()

  if (!cart) {
    return { ok: true }
  }

  if (quantity <= 0) {
    const { error } = await supabase
      .from('cart_items')
      .delete()
      .eq('cart_id', cart.id)
      .eq('product_id', productId)

    if (error) return { ok: false, error: error.message }
  } else {
    const { error } = await supabase
      .from('cart_items')
      .update({ quantity: Math.min(quantity, 99) })
      .eq('cart_id', cart.id)
      .eq('product_id', productId)

    if (error) return { ok: false, error: error.message }
  }

  revalidatePath('/panier')
  return { ok: true }
}

export async function syncGuestCartAction(
  guestItems: { productId: string; quantity: number }[]
): Promise<ActionResult> {
  if (!guestItems.length) return { ok: true }

  for (const item of guestItems) {
    const quantity = Math.min(Math.floor(Number(item.quantity)), 99)
    if (quantity > 0) {
      // Un article devenu indisponible est ignoré sans bloquer les autres
      await addToCartAction(item.productId, quantity)
    }
  }

  revalidatePath('/panier')
  return { ok: true }
}

export async function placeOrderAction(
  input: PlaceOrderInput
): Promise<ActionResult<{ orderNumber: string }>> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { ok: false, error: 'Veuillez vous connecter pour commander.' }
  }

  const recipientName = input.recipientName.trim()
  const recipientPhone = input.recipientPhone.trim()
  const addressLine = input.addressLine.trim()
  const city = input.city.trim()
  const notes = input.notes.trim()

  if (!recipientName || !recipientPhone) {
    return {
      ok: false,
      error: 'Le nom et le numéro de téléphone sont obligatoires.',
    }
  }

  if (input.deliveryMethod === 'delivery' && !addressLine) {
    return {
      ok: false,
      error: 'Veuillez renseigner une adresse de livraison.',
    }
  }

  const { data: orderNumber, error } = await supabase.rpc('place_order', {
    p_delivery_method: input.deliveryMethod,
    p_recipient_name: recipientName,
    p_recipient_phone: recipientPhone,
    p_address_line: addressLine,
    p_city: city,
    p_notes: notes,
    // Pas de paiement en ligne : toujours réglé en espèces à la réception.
    p_payment_provider: 'cash',
  })

  if (error || !orderNumber) {
    return {
      ok: false,
      error: error?.message ?? 'Erreur lors de la création de commande.',
    }
  }

  revalidatePath('/panier')
  revalidatePath('/commandes')

  return { ok: true, data: { orderNumber } }
}

export async function cancelOrderAction(orderId: string): Promise<ActionResult> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { ok: false, error: 'Connexion requise.' }
  }

  const { error } = await supabase.rpc('cancel_order', { p_order_id: orderId })
  if (error) {
    return { ok: false, error: error.message }
  }

  revalidatePath('/commandes')
  return { ok: true }
}
