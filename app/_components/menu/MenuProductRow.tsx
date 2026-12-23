import type { MenuItem } from '@/lib/data/menu'

/** 10000 → « 10 000 Ar » (espaces insécables) */
function formatPrice(price: number) {
  return `${String(price).replace(/\B(?=(\d{3})+$)/g, '\u00a0')}\u00a0Ar`
}

export function MenuProductRow({ item }: { item: MenuItem }) {
  return (
    <li className="menu-row">
      <span>{item.name}</span>
      <span aria-hidden="true" className="menu-dots" />
      <span>{formatPrice(item.price)}</span>
    </li>
  )
}
