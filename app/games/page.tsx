import type { Metadata } from 'next'
import { GameCard } from 'app/components/game-card'
import { games } from './data'

export const metadata: Metadata = {
  title: 'Games',
  description: 'Discover games made by the Grinding Vision team.',
}

export default function GamesPage() {
  return (
    <section>
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">Games</h1>

      <div className="space-y-6">
        {games.map((g) => (
          <GameCard
            key={g.slug}
            title={g.title}
            description={
              <>
                {g.tagline} <br /> {g.shortDescription}
              </>
            }
            imageSrc={g.imageSrc}
            imageAlt={g.imageAlt}
            stores={g.stores}
            detailsHref={`/games/${g.slug}`}
            priorityImage
          />
        ))}
      </div>
    </section>
  )
}
