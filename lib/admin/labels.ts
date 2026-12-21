export const ORDER_STATUS_LABELS: Record<string, string> = {
  pending: 'En attente',
  confirmed: 'Confirmée',
  preparing: 'En préparation',
  ready: 'Prête',
  out_for_delivery: 'En livraison',
  completed: 'Terminée',
  cancelled: 'Annulée',
}

export const PAYMENT_STATUS_LABELS: Record<string, string> = {
  pending: 'À encaisser à la livraison',
  paid: 'Encaissé',
  failed: 'Échoué',
  refunded: 'Remboursé',
}

export const PAYMENT_PROVIDER_LABELS: Record<string, string> = {
  mvola: 'MVola',
  orange_money: 'Orange Money',
  airtel_money: 'Airtel Money',
  cash: 'Espèces à la réception',
  card: 'Carte',
}

/** Étape suivante logique pour chaque statut (null = terminal). */
export function nextStatuses(
  status: string,
  deliveryMethod: string | null
): { next: string | null; cancellable: boolean } {
  switch (status) {
    case 'pending':
      return { next: 'confirmed', cancellable: true }
    case 'confirmed':
      return { next: 'preparing', cancellable: true }
    case 'preparing':
      return { next: 'ready', cancellable: true }
    case 'ready':
      return {
        next: deliveryMethod === 'delivery' ? 'out_for_delivery' : 'completed',
        cancellable: true,
      }
    case 'out_for_delivery':
      return { next: 'completed', cancellable: true }
    default:
      return { next: null, cancellable: false }
  }
}

export const NEXT_ACTION_LABELS: Record<string, string> = {
  confirmed: 'Confirmer',
  preparing: 'Passer en préparation',
  ready: 'Marquer prête',
  out_for_delivery: 'Partie en livraison',
  completed: 'Terminer',
}

export const ORDER_STATUSES = Object.keys(ORDER_STATUS_LABELS)

export function formatAr(value: number): string {
  return `${Math.round(value).toLocaleString('fr-FR')} Ar`
}
