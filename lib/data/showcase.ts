export type ProductCategorySlug = 'Barquettes' | 'Cornets' | 'Esquimaux'

export interface ShowcaseProduct {
  id: string
  category: ProductCategorySlug
  categoryLabel: string
  name: string
  shortDescriptor: string
  description: string
  flavors: readonly string[]
  imageSrc: string
  imageAlt: string
  imageWidth: number
  imageHeight: number
  featured?: boolean
  hasStrawberryAccent?: boolean
}

export interface ConfirmedFlavor {
  name: string
  sourceNote: string
  description: string
  dotColor: string
}

export const BRAND_LABEL = {
  src: '/images/rh-glace-label.jpg',
  alt: 'Étiquette de conditionnement R&H GLACE — Saveurs de Menabe, Le plaisir glacé à tout moment !',
  width: 1026,
  height: 770,
} as const

export const HERO_FEATURED_IMAGE = {
  src: '/images/Pot de glace R&H aux trois saveurs.png',
  alt: 'Barquette de glace R&H GLACE avec son étiquette d’origine et trois saveurs',
  width: 1536,
  height: 1024,
} as const

export const SHOWCASE_PRODUCTS: readonly ShowcaseProduct[] = [
  {
    id: 'barquette-trois-saveurs',
    category: 'Barquettes',
    categoryLabel: 'Barquettes de glace',
    name: 'Barquette R&H aux trois saveurs',
    shortDescriptor: 'Vanille, Coco & Baobab',
    description:
      'La barquette R&H GLACE présentée avec son étiquette illustrée d’origine, réunissant les trois saveurs phares de la marque.',
    flavors: ['Vanille', 'Coco', 'Baobab'],
    imageSrc: '/images/Pot de glace R&H aux trois saveurs.png',
    imageAlt: 'Barquette R&H GLACE aux trois saveurs : Vanille, Coco et Baobab',
    imageWidth: 1536,
    imageHeight: 1024,
    featured: true,
  },
  {
    id: 'trio-cornets-gourmands',
    category: 'Cornets',
    categoryLabel: 'Cornets',
    name: 'Cornets individuels gourmands',
    shortDescriptor: 'Vanille, Chocolat & Fraise',
    description:
      'Trois cornets gaufrés individuels — un parfum par cornet — nappés de sauce chocolat et d’éclats croquants.',
    flavors: ['Vanille', 'Chocolat', 'Fraise'],
    imageSrc: '/images/Trio de cornets glacés gourmands.png',
    imageAlt: 'Trois cornets individuels vanille, chocolat et fraise nappés de chocolat',
    imageWidth: 1536,
    imageHeight: 1024,
    hasStrawberryAccent: true,
  },
  {
    id: 'cornet-chocolat-noix',
    category: 'Cornets',
    categoryLabel: 'Cornets',
    name: 'Cornet glacé nappé chocolat & noix',
    shortDescriptor: 'Trois boules & nappage chocolat',
    description:
      'Un cornet gaufré généreux garni de trois boules glacées, avec nappage au chocolat et éclats de noix.',
    flavors: ['Vanille', 'Chocolat', 'Fraise'],
    imageSrc: '/images/Cornet glacé nappé de chocolat et noix.png',
    imageAlt: 'Cornet glacé trois boules nappé de chocolat et éclats de noix',
    imageWidth: 1024,
    imageHeight: 1536,
    hasStrawberryAccent: true,
  },
  {
    id: 'trio-esquimaux',
    category: 'Esquimaux',
    categoryLabel: 'Esquimaux',
    name: 'Esquimaux givrés aux fruits & chocolat',
    shortDescriptor: 'Bâtonnets glacés rafraîchissants',
    description:
      'Une sélection d’esquimaux sur bâtonnets aux notes chocolatées et fruitées pour une pause fraîcheur à tout moment.',
    flavors: ['Chocolat', 'Fruit jaune', 'Fruit rouge'],
    imageSrc: '/images/Trio de glaces givrées aux fruits et chocolat.png',
    imageAlt: 'Trois esquimaux givrés au chocolat et aux fruits',
    imageWidth: 1536,
    imageHeight: 1024,
    hasStrawberryAccent: true,
  },
]

export const CONFIRMED_FLAVORS: readonly ConfirmedFlavor[] = [
  {
    name: 'Vanille',
    sourceNote: 'Saveur confirmée sur l’étiquette',
    description:
      'Une douceur classique et parfumée, représentée sur l’étiquette d’origine R&H GLACE.',
    dotColor: '#F5AE16',
  },
  {
    name: 'Coco',
    sourceNote: 'Saveur confirmée sur l’étiquette',
    description:
      'Une saveur tropicale fraîche et onctueuse à la noix de coco, signature des Saveurs de Menabe.',
    dotColor: '#1685D8',
  },
  {
    name: 'Baobab',
    sourceNote: 'Saveur confirmée sur l’étiquette',
    description:
      'Le goût fruité et caractéristique du fruit de baobab, emblématique du Menabe.',
    dotColor: '#C2412D',
  },
]
