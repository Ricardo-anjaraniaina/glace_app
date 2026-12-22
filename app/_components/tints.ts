/** Aplats « parfum » utilisés derrière les produits. Texte foncé lisible sur chacun. */
export const TINTS = {
  sky: 'bg-[#BDE3F6]',
  strawberry: 'bg-[#F9C9D2]',
  vanilla: 'bg-[#FBDC85]',
  mint: 'bg-[#BFE6DA]',
} as const

export type Tint = keyof typeof TINTS
