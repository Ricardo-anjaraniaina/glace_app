export interface ShowcaseProduct {
  id: string
  category: 'Barquettes de glace' | 'Cornets' | 'Esquimaux'
  name: string
  shortLabel: string
  description: string
  flavors: readonly string[]
  priceNote?: string
  imageSrc: string
  imageAlt: string
  imageWidth: number
  imageHeight: number
  hasStrawberryAccent?: boolean
}

export interface ConfirmedFlavor {
  name: string
  originLabel: string
  description: string
  swatchClass: string
}

export const BRAND_LABEL = {
  src: '/images/rh-glace-label.jpg',
  alt: 'Étiquette officielle R&H GLACE — Saveurs de Menabe, Le plaisir glacé à tout moment !',
  width: 1026,
  height: 770,
} as const

export const SHOWCASE_PRODUCTS: readonly ShowcaseProduct[] = [
  {
    id: 'barquette-trois-saveurs',
    category: 'Barquettes de glace',
    name: 'Barquette R&H aux trois saveurs',
    shortLabel: 'Barquette 3 saveurs',
    description:
      'Barquette glacée prête à partager, réunissant les trois saveurs signature de l’étiquette R&H GLACE.',
    flavors: ['Vanille', 'Coco', 'Baobab'],
    priceNote: 'À partir de 10 000 Ar',
    imageSrc: '/images/Pot de glace R&H aux trois saveurs.png',
    imageAlt: 'Barquette de glace R&H GLACE aux trois saveurs : Vanille, Coco et Baobab',
    imageWidth: 1536,
    imageHeight: 1024,
  },
  {
    id: 'trio-cornets-gourmands',
    category: 'Cornets',
    name: 'Cornets gourmands (vanille, chocolat, fraise)',
    shortLabel: 'Cornets individuels',
    description:
      'Trois cornets gaufrés individuels — vanille, chocolat et fraise — nappés de sauce chocolat et d’éclats de noix.',
    flavors: ['Vanille', 'Chocolat', 'Fraise'],
    imageSrc: '/images/Trio de cornets glacés gourmands.png',
    imageAlt: 'Trois cornets individuels vanille, chocolat et fraise nappés de chocolat et noix',
    imageWidth: 1536,
    imageHeight: 1024,
    hasStrawberryAccent: true,
  },
  {
    id: 'cornet-chocolat-noix',
    category: 'Cornets',
    name: 'Cornet glacé nappé chocolat & noix',
    shortLabel: 'Cornet nappé',
    description:
      'Cornet gaufré garni de trois boules glacées, généreusement nappé de chocolat fondant et d’éclats croquants.',
    flavors: ['Vanille', 'Chocolat', 'Fraise'],
    imageSrc: '/images/Cornet glacé nappé de chocolat et noix.png',
    imageAlt: 'Cornet glacé à trois boules nappé de chocolat et d’éclats de noix',
    imageWidth: 1024,
    imageHeight: 1536,
    hasStrawberryAccent: true,
  },
  {
    id: 'trio-esquimaux',
    category: 'Esquimaux',
    name: 'Esquimaux givrés aux fruits & chocolat',
    shortLabel: 'Esquimaux givrés',
    description:
      'Bâtonnets glacés rafraîchissants aux parfums fruités et chocolat.',
    flavors: ['Chocolat', 'Fruit jaune', 'Fruit rouge'],
    priceNote: '3 000 Ar',
    imageSrc: '/images/Trio de glaces givrées aux fruits et chocolat.png',
    imageAlt: 'Trio d’esquimaux givrés au chocolat et aux fruits',
    imageWidth: 1536,
    imageHeight: 1024,
    hasStrawberryAccent: true,
  },
]

export const CONFIRMED_LABEL_FLAVORS: readonly ConfirmedFlavor[] = [
  {
    name: 'Vanille',
    originLabel: 'Saveur de l’étiquette R&H',
    description:
      'Douce, parfumée et crémeuse, inspirée de la gousse de vanille représentée sur l’étiquette R&H GLACE.',
    swatchClass: 'bg-[#F5AE16]',
  },
  {
    name: 'Coco',
    originLabel: 'Saveur de l’étiquette R&H',
    description:
      'Une note tropicale fraîche et onctueuse à la noix de coco, fidèle à la signature Saveurs de Menabe.',
    swatchClass: 'bg-[#1685D8]',
  },
  {
    name: 'Baobab',
    originLabel: 'Saveur de l’étiquette R&H',
    description:
      'Le goût fruité et légèrement acidulé du fruit de baobab, emblème du Menabe.',
    swatchClass: 'bg-[#C2412D]',
  },
]
