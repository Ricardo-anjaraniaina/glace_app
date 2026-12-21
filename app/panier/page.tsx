'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useCart } from '@/app/_components/CartProvider'
import { placeOrderAction, type PlaceOrderInput } from '@/app/actions/shop'

const PAYMENT_OPTIONS: {
  value: PlaceOrderInput['paymentProvider']
  label: string
}[] = [
  { value: 'cash', label: 'Paiement à la livraison / au retrait (Espèces)' },
  { value: 'mvola', label: 'MVola' },
  { value: 'orange_money', label: 'Orange Money' },
  { value: 'airtel_money', label: 'Airtel Money' },
  { value: 'card', label: 'Carte bancaire' },
]

export default function PanierPage() {
  const router = useRouter()
  const {
    user,
    authLoading,
    items,
    pendingActionId,
    updateQuantity,
    refreshCart,
  } = useCart()

  const [deliveryMethod, setDeliveryMethod] =
    useState<PlaceOrderInput['deliveryMethod']>('pickup')
  const [recipientName, setRecipientName] = useState('')
  const [recipientPhone, setRecipientPhone] = useState('')
  const [addressLine, setAddressLine] = useState('')
  const [city, setCity] = useState('')
  const [notes, setNotes] = useState('')
  const [paymentProvider, setPaymentProvider] =
    useState<PlaceOrderInput['paymentProvider']>('cash')

  const unavailableItems = items.filter((i) => !i.isAvailable)
  const hasUnavailable = unavailableItems.length > 0
  const subtotal = items
    .filter((i) => i.isAvailable)
    .reduce((sum, i) => sum + i.price * i.quantity, 0)

  const [submitting, setSubmitting] = useState(false)
  const [orderError, setOrderError] = useState<string | null>(null)

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault()
    if (hasUnavailable) {
      setOrderError('Retirez les articles indisponibles pour continuer.')
      return
    }
    setOrderError(null)
    setSubmitting(true)

    try {
      const res = await placeOrderAction({
        deliveryMethod,
        recipientName,
        recipientPhone,
        addressLine,
        city,
        notes,
        paymentProvider,
      })

      if (!res.ok) {
        setOrderError(res.error ?? 'Erreur lors de la validation.')
        return
      }

      await refreshCart()
      router.push('/commandes')
      router.refresh()
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
            R&amp;H GLACE
          </p>
          <h1 className="font-editorial mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Mon panier
          </h1>
        </div>
        <Link
          href="/boutique"
          className="text-sm font-semibold text-primary hover:underline"
        >
          ← Continuer mes achats
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="rounded-[2rem] border border-dashed border-border bg-surface p-12 text-center">
          <h2 className="font-editorial text-xl font-bold text-foreground">
            Votre panier est vide
          </h2>
          <p className="mt-2 text-sm text-muted">
            Découvrez nos barquettes, esquimaux et yaourts à boire en boutique.
          </p>
          <Link
            href="/boutique"
            className="mt-6 inline-flex rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary-bright"
          >
            Aller à la boutique
          </Link>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Liste des articles */}
          <div className="space-y-4 lg:col-span-7">
            {items.map((item) => {
              const isBusy = pendingActionId === item.productId
              return (
                <div
                  key={item.productId}
                  className="flex flex-col gap-4 rounded-3xl border border-border bg-surface p-5 shadow-sm sm:flex-row sm:items-center"
                >
                  <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-surface-soft p-2">
                    {item.imageUrl ? (
                      <Image
                        src={item.imageUrl}
                        alt={item.name}
                        width={160}
                        height={120}
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <span className="text-xs font-bold text-primary">
                        R&amp;H
                      </span>
                    )}
                  </div>

                  <div className="flex-1">
                    {item.categoryName && (
                      <span className="text-xs font-semibold text-primary">
                        {item.categoryName}
                      </span>
                    )}
                    <h2 className="font-editorial text-lg font-bold text-foreground">
                      {item.name}
                    </h2>
                    <p className="mt-0.5 text-sm text-muted">
                      {item.price.toLocaleString('fr-FR')} Ar l&apos;unité
                    </p>
                    {!item.isAvailable && (
                      <p className="mt-1 text-xs font-semibold text-rose-600">
                        Indisponible — à retirer pour commander
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                    <div className="inline-flex items-center rounded-full border border-border bg-surface-soft">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity - 1)
                        }
                        aria-label={`Diminuer ${item.name}`}
                        className="h-8 w-8 text-base font-bold text-foreground hover:text-primary disabled:opacity-40"
                      >
                        −
                      </button>
                      <span className="w-7 text-center text-sm font-bold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity + 1)
                        }
                        aria-label={`Augmenter ${item.name}`}
                        className="h-8 w-8 text-base font-bold text-foreground hover:text-primary disabled:opacity-40"
                      >
                        +
                      </button>
                    </div>

                    <div className="text-right">
                      <p
                        className={`font-bold ${item.isAvailable ? 'text-primary' : 'text-muted line-through'}`}
                      >
                        {(item.price * item.quantity).toLocaleString('fr-FR')} Ar
                      </p>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => updateQuantity(item.productId, 0)}
                        className="mt-0.5 text-xs font-medium text-rose-600 hover:underline"
                      >
                        Retirer
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Récapitulatif + Validation */}
          <div className="lg:col-span-5">
            <div className="rounded-[2rem] border border-border bg-surface p-6 shadow-sm sm:p-7">
              <h2 className="font-editorial text-xl font-bold text-foreground">
                Récapitulatif
              </h2>

              <div className="mt-4 flex items-center justify-between border-b border-border pb-4 text-sm">
                <span className="text-muted">Sous-total</span>
                <span className="text-lg font-extrabold text-primary">
                  {subtotal.toLocaleString('fr-FR')} Ar
                </span>
              </div>

              {authLoading ? (
                <p className="mt-5 text-sm text-muted">
                  Vérification de votre session...
                </p>
              ) : !user ? (
                <div className="mt-5 rounded-2xl border border-border bg-surface-soft p-5">
                  <p className="text-sm font-semibold text-foreground">
                    Connectez-vous pour finaliser votre commande
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    Votre panier sera automatiquement conservé et lié à votre
                    compte dès la connexion.
                  </p>
                  <Link
                    href="/connexion?next=/panier"
                    className="mt-4 inline-flex w-full justify-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary-bright"
                  >
                    Se connecter / Créer un compte
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleCheckout} className="mt-5 space-y-4">
                  {/* Mode de retrait / livraison */}
                  <div>
                    <span className="block text-sm font-semibold text-foreground">
                      Réception de la commande
                    </span>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setDeliveryMethod('pickup')}
                        className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                          deliveryMethod === 'pickup'
                            ? 'border-primary bg-primary/10 text-primary'
                            : 'border-border bg-surface-soft text-muted'
                        }`}
                      >
                        Retrait sur place
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeliveryMethod('delivery')}
                        className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                          deliveryMethod === 'delivery'
                            ? 'border-primary bg-primary/10 text-primary'
                            : 'border-border bg-surface-soft text-muted'
                        }`}
                      >
                        Livraison
                      </button>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="recipientName"
                      className="block text-xs font-semibold text-foreground"
                    >
                      Nom du destinataire
                    </label>
                    <input
                      id="recipientName"
                      type="text"
                      required
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      placeholder="Nom et prénom"
                      className="mt-1 w-full rounded-xl border border-border bg-surface-soft px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="recipientPhone"
                      className="block text-xs font-semibold text-foreground"
                    >
                      Téléphone
                    </label>
                    <input
                      id="recipientPhone"
                      type="tel"
                      required
                      value={recipientPhone}
                      onChange={(e) => setRecipientPhone(e.target.value)}
                      placeholder="034 00 000 00"
                      className="mt-1 w-full rounded-xl border border-border bg-surface-soft px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                    />
                  </div>

                  {deliveryMethod === 'delivery' && (
                    <>
                      <div>
                        <label
                          htmlFor="addressLine"
                          className="block text-xs font-semibold text-foreground"
                        >
                          Adresse de livraison
                        </label>
                        <input
                          id="addressLine"
                          type="text"
                          required
                          value={addressLine}
                          onChange={(e) => setAddressLine(e.target.value)}
                          placeholder="Quartier, rue, repère"
                          className="mt-1 w-full rounded-xl border border-border bg-surface-soft px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="city"
                          className="block text-xs font-semibold text-foreground"
                        >
                          Ville (optionnel)
                        </label>
                        <input
                          id="city"
                          type="text"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="Ex : Morondava"
                          className="mt-1 w-full rounded-xl border border-border bg-surface-soft px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                        />
                      </div>
                    </>
                  )}

                  <div>
                    <label
                      htmlFor="paymentProvider"
                      className="block text-xs font-semibold text-foreground"
                    >
                      Moyen de paiement
                    </label>
                    <select
                      id="paymentProvider"
                      value={paymentProvider}
                      onChange={(e) =>
                        setPaymentProvider(
                          e.target.value as PlaceOrderInput['paymentProvider']
                        )
                      }
                      className="mt-1 w-full rounded-xl border border-border bg-surface-soft px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                    >
                      {PAYMENT_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="notes"
                      className="block text-xs font-semibold text-foreground"
                    >
                      Précisions (optionnel)
                    </label>
                    <textarea
                      id="notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Ex : heure souhaitée, parfum préféré..."
                      className="mt-1 w-full rounded-xl border border-border bg-surface-soft px-3.5 py-2 text-sm outline-none focus:border-primary"
                    />
                  </div>

                  {orderError && (
                    <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700">
                      {orderError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting || hasUnavailable || subtotal <= 0}
                    className="w-full rounded-full bg-primary py-3.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary-bright disabled:opacity-60"
                  >
                    {submitting
                      ? 'Enregistrement...'
                      : `Confirmer la commande (${subtotal.toLocaleString('fr-FR')} Ar)`}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
