export type MenuTone = 'yellow' | 'pink' | 'cyan'

export interface MenuItem {
  name: string
  /** Prix en ariary */
  price: number
}

export interface MenuCategoryData {
  id: string
  label: string
  tone: MenuTone
  items: readonly MenuItem[]
}

/** Produits et prix repris du catalogue Supabase le 23/12/2026. À modifier ici. */
export const MENU_CATEGORIES: readonly MenuCategoryData[] = [
  {
    id: 'barquettes',
    label: 'Barquettes',
    tone: 'yellow',
    items: [
      { name: 'Petite', price: 10000 },
      { name: 'Moyenne', price: 20000 },
      { name: 'Familiale', price: 30000 },
    ],
  },
  {
    id: 'esquimaux',
    label: 'Esquimaux',
    tone: 'pink',
    items: [
      { name: 'Coco', price: 3000 },
      { name: 'Vanille', price: 3000 },
      { name: 'Baobab', price: 3000 },
    ],
  },
  {
    id: 'yaourts',
    label: 'Yaourts',
    tone: 'cyan',
    items: [
      { name: 'À boire, petit', price: 500 },
      { name: 'À boire, grand', price: 1000 },
    ],
  },
]
