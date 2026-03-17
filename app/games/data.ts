import type { StoreLink } from 'app/components/game-card'

export type Game = {
  slug: string
  title: string
  tagline: string
  shortDescription: string
  imageSrc: string
  imageAlt: string
  stores: StoreLink[]
  about: string[]
  features: string[]
}

export const games: Game[] = [
  {
    slug: 'block-flow',
    title: 'Block Flow',
    tagline: 'Free and addictive',
    shortDescription: 'block puzzle mini-game',
    imageSrc: '/block-flow.png',
    imageAlt: 'Block Flow',
    stores: [
      {
        label: 'Google Play',
        iconSrc: '/gp-w-en.svg',
        href: 'https://play.google.com/store/apps/details?id=com.rbb.app',
      },
      {
        label: 'RuStore',
        iconSrc: '/rustore-w-en.svg',
        href: 'https://www.rustore.ru/catalog/app/com.rbb.app',
      },
      // { label: 'App Store', iconSrc: '/ap-w-en.svg', href: 'https://apps.apple.com/app/com.rbb.app' },
      // { label: 'AppGallery', iconSrc: '/ag-w-en.svg', href: 'https://appgallery.huawei.com/app/com.rbb.app' },
    ],
    about: [
      'Block Flow is a compact block puzzle you can play in short bursts — perfect for quick breaks.',
      'Place blocks, clear lines, and build high-scoring combos. Easy to learn, hard to master.',
    ],
    features: [
      'Simple and satisfying block placement',
      'Quick sessions — play whenever you have a minute',
      'Clean visuals and responsive controls',
      'Offline-friendly gameplay',
    ],
  },
]

export function getGame(slug: string) {
  return games.find((g) => g.slug === slug)
}

