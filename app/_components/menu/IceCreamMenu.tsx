import { Montserrat } from 'next/font/google'
import { MENU_CATEGORIES } from '@/lib/data/menu'
import { DecorativeIceCream } from './DecorativeIceCream'
import { MenuCategory } from './MenuCategory'
import { MenuHeader } from './MenuHeader'

const montserrat = Montserrat({ subsets: ['latin'], display: 'swap' })

/** Carte façon affiche rétro (7:10). Mise à l'échelle : voir `.menu-*` dans globals.css. */
export function IceCreamMenu() {
  return (
    <section id="nos-glaces" className="scroll-mt-20 px-4 py-16 sm:px-8 sm:py-24">
      <div className={`menu-card ${montserrat.className}`}>
        <div className="menu-poster">
          <MenuHeader />
          {MENU_CATEGORIES.map((category) => (
            <MenuCategory key={category.id} category={category} />
          ))}
          <DecorativeIceCream variant="sundae" className="menu-sundae" />
        </div>
      </div>
    </section>
  )
}
