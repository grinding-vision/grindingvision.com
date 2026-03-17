import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { GameCard } from 'app/components/game-card'
import { baseUrl } from 'app/sitemap'
import { games, getGame } from '../data'

export async function generateStaticParams() {
  return games.map((g) => ({ slug: g.slug }))
}

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const game = getGame(slug)
  if (!game) return {}

  const title = game.title
  const description = `${game.tagline} ${game.shortDescription}`.trim()

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `${baseUrl}/games/${game.slug}`,
      images: [{ url: `${baseUrl}${game.imageSrc}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${baseUrl}${game.imageSrc}`],
    },
  }
}

export default async function GameDetailPage({ params }: Props) {
  const { slug } = await params
  const game = getGame(slug)
  if (!game) notFound()

  return (
    <section>
      <div className="mb-6">
        <Link
          href="/games"
          className="text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors"
        >
          ← back to games
        </Link>
      </div>

      <h1 className="mb-2 text-2xl font-semibold tracking-tighter">
        {game.title}
      </h1>
      <p className="mb-8 text-neutral-600 dark:text-neutral-400">
        {game.tagline} {game.shortDescription}
      </p>

      <GameCard
        title={game.title}
        description={
          <>
            {game.tagline} <br /> {game.shortDescription}
          </>
        }
        imageSrc={game.imageSrc}
        imageAlt={game.imageAlt}
        stores={game.stores}
        priorityImage
      />

      <div className="mt-10 space-y-10">
        <section className="prose">
          <h2>About</h2>
          {game.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>

        <section className="prose">
          <h2>Features</h2>
          <ul>
            {game.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  )
}

