'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import type { User } from '@supabase/supabase-js'
import { createClient } from '@/lib/supabase/client'
import {
  addToCartAction,
  getServerCartAction,
  syncGuestCartAction,
  updateCartItemQuantityAction,
  type CartProductSnapshot,
} from '@/app/actions/shop'

const GUEST_CART_KEY = 'rh_glace_guest_cart_v1'

interface CartContextValue {
  user: User | null
  authLoading: boolean
  items: CartProductSnapshot[]
  totalCount: number
  subtotal: number
  pendingActionId: string | null
  addItem: (
    product: Omit<CartProductSnapshot, 'quantity'>,
    quantity?: number
  ) => Promise<{ ok: boolean; error?: string }>
  updateQuantity: (
    productId: string,
    quantity: number
  ) => Promise<{ ok: boolean; error?: string }>
  refreshCart: () => Promise<void>
  signOut: () => Promise<void>
}

const CartContext = createContext<CartContextValue | null>(null)

function readGuestCart(): CartProductSnapshot[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(GUEST_CART_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeGuestCart(items: CartProductSnapshot[]) {
  if (typeof window === 'undefined') return
  try {
    if (items.length === 0) {
      window.localStorage.removeItem(GUEST_CART_KEY)
    } else {
      window.localStorage.setItem(GUEST_CART_KEY, JSON.stringify(items))
    }
  } catch {
    // Ignore storage quota errors
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const supabase = useMemo(() => createClient(), [])
  const [user, setUser] = useState<User | null>(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [items, setItems] = useState<CartProductSnapshot[]>([])
  const [pendingActionId, setPendingActionId] = useState<string | null>(null)

  const loadServerCart = useCallback(async () => {
    // On vide le panier invité AVANT l'appel serveur : deux chargements
    // simultanés (init + onAuthStateChange) ne fusionnent plus deux fois.
    const guestItems = readGuestCart()
    if (guestItems.length > 0) {
      writeGuestCart([])
      const res = await syncGuestCartAction(
        guestItems.map((i) => ({ productId: i.productId, quantity: i.quantity }))
      )
      if (!res.ok) writeGuestCart(guestItems)
    }

    const res = await getServerCartAction()
    if (res.ok && res.data) {
      setItems(res.data)
    }
  }, [])

  const refreshCart = useCallback(async () => {
    if (user) {
      await loadServerCart()
    } else {
      setItems(readGuestCart())
    }
  }, [user, loadServerCart])

  useEffect(() => {
    let active = true

    async function init() {
      const {
        data: { user: initialUser },
      } = await supabase.auth.getUser()

      if (!active) return
      setUser(initialUser)
      setAuthLoading(false)

      if (initialUser) {
        await loadServerCart()
      } else {
        setItems(readGuestCart())
      }
    }

    init()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      // La session initiale est déjà traitée par init()
      if (event === 'INITIAL_SESSION') return
      const nextUser = session?.user ?? null
      setUser(nextUser)
      setAuthLoading(false)

      if (nextUser) {
        await loadServerCart()
      } else {
        setItems(readGuestCart())
      }
    })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [supabase, loadServerCart])

  const addItem = useCallback(
    async (
      product: Omit<CartProductSnapshot, 'quantity'>,
      quantity = 1
    ): Promise<{ ok: boolean; error?: string }> => {
      setPendingActionId(product.productId)
      try {
        if (user) {
          const res = await addToCartAction(product.productId, quantity)
          if (!res.ok) return res
          await loadServerCart()
          return { ok: true }
        }

        setItems((prev) => {
          const existing = prev.find((i) => i.productId === product.productId)
          const next = existing
            ? prev.map((i) =>
                i.productId === product.productId
                  ? { ...i, quantity: Math.min(i.quantity + quantity, 99) }
                  : i
              )
            : [...prev, { ...product, quantity }]
          writeGuestCart(next)
          return next
        })
        return { ok: true }
      } finally {
        setPendingActionId(null)
      }
    },
    [user, loadServerCart]
  )

  const updateQuantity = useCallback(
    async (
      productId: string,
      quantity: number
    ): Promise<{ ok: boolean; error?: string }> => {
      setPendingActionId(productId)
      try {
        if (user) {
          const res = await updateCartItemQuantityAction(productId, quantity)
          if (!res.ok) return res
          await loadServerCart()
          return { ok: true }
        }

        setItems((prev) => {
          const next =
            quantity <= 0
              ? prev.filter((i) => i.productId !== productId)
              : prev.map((i) =>
                  i.productId === productId
                    ? { ...i, quantity: Math.min(quantity, 99) }
                    : i
                )
          writeGuestCart(next)
          return next
        })
        return { ok: true }
      } finally {
        setPendingActionId(null)
      }
    },
    [user, loadServerCart]
  )

  const signOut = useCallback(async () => {
    await supabase.auth.signOut()
    setUser(null)
    setItems(readGuestCart())
  }, [supabase])

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  )
  const subtotal = useMemo(
    () =>
      items.reduce(
        (sum, item) =>
          item.isAvailable ? sum + item.price * item.quantity : sum,
        0
      ),
    [items]
  )

  return (
    <CartContext.Provider
      value={{
        user,
        authLoading,
        items,
        totalCount,
        subtotal,
        pendingActionId,
        addItem,
        updateQuantity,
        refreshCart,
        signOut,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) {
    throw new Error('useCart must be used inside CartProvider')
  }
  return ctx
}
