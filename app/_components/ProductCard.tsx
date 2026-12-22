import Image from 'next/image'
import Link from 'next/link'
import type { ShowcaseProduct } from '@/lib/data/showcase'
import { TINTS } from './tints'

const FLAVOR_COLORS: Record<string, string> = {
  Vanille: '#FFF0B8',
  Coco: '#FFFFFF',
  Baobab: '#E27A8B',
  Chocolat: '#5B2E1E',
  Fraise: '#E05370',
  'Fruit jaune': '#F5AE16',
  'Fruit rouge': '#CF2A40',
}

/** Chaque parfum est représenté par sa petite boule de glace. */
export function FlavorList({ flavors }: { flavors: readonly string[] }) {
  return (
    <ul aria-label="Parfums" className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold text-foreground">
      {flavors.map((flavor) => (
        <li key={flavor} className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="h-4 w-4 rounded-full ring-2 ring-white/80"
            style={{ backgroundColor: FLAVOR_COLORS[flavor] ?? '#FFFFFF' }}
          />
          {flavor}
        </li>
      ))}
    </ul>
  )
}

export function ProductCard({ product }: { product: ShowcaseProduct }) {
  return (
    <article className={`group relative flex h-full flex-col rounded-[2rem] px-6 pb-6 ${TINTS[product.tint]}`}>
      {/* Le produit dépasse volontairement du haut de la carte */}
      <div className="-mt-14 flex h-72 items-center justify-center">
        <Image
          src={product.imageSrc}
          alt={product.imageAlt}
          width={product.imageWidth}
          height={product.imageHeight}
          sizes="(min-width: 1024px) 420px, (min-width: 640px) 45vw, 90vw"
          className="h-full w-full object-contain drop-shadow-[0_18px_14px_rgb(23_36_58/0.22)] transition duration-500 group-hover:-translate-y-2 group-hover:-rotate-2"
        />
      </div>

      <h3 className="font-editorial mt-5 text-2xl leading-tight font-semibold text-balance text-foreground">
        {product.name}
      </h3>
      <p className="mt-2 mb-5 text-sm leading-relaxed text-foreground/80">{product.description}</p>

      <div className="mt-auto">
        <FlavorList flavors={product.flavors} />
        <Link
          href="/boutique"
          aria-label={`Voir la boutique : ${product.name}`}
          className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-semibold text-white transition after:absolute after:inset-0 after:rounded-[2rem] group-hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Voir la boutique
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </div>
    </article>
  )
}
