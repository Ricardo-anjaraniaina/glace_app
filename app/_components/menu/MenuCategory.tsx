import type { MenuCategoryData, MenuTone } from '@/lib/data/menu'
import { MenuProductRow } from './MenuProductRow'

const PILL: Record<MenuTone, string> = {
  yellow: 'bg-[#F7E84D]',
  pink: 'bg-[#F5B5BC]',
  cyan: 'bg-[#76D7E3]',
}

export function MenuCategory({ category }: { category: MenuCategoryData }) {
  return (
    <div className="menu-category">
      <h3 className={`menu-pill ${PILL[category.tone]}`}>{category.label}</h3>
      <ul className="menu-list">
        {category.items.map((item) => (
          <MenuProductRow key={item.name} item={item} />
        ))}
      </ul>
    </div>
  )
}
