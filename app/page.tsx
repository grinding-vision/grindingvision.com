import { BlogPosts } from 'app/components/posts'
import Link from 'next/link'
import { GameCard } from 'app/components/game-card'
import { games } from 'app/games/data'

export default function Page() {
  const newGame = games[0]

  return (
    <section>
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">
        Grinding Vision
      </h1>
      <p className="mb-4">
        {`Grinding Vision is a mobile game studio building original experiences for iOS and Android. We combine gameplay-first design, strong visual identity, and data-informed live operations to create games players return to every day.`}
      </p>

      <div className="my-10">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h2 className="text-xl font-semibold tracking-tighter">
            Our new game
          </h2>
          <Link
            href="/games"
            className="text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors"
          >
            all games →
          </Link>
        </div>
        <GameCard
          title={newGame.title}
          description={
            <>
              {newGame.tagline} {newGame.shortDescription}
            </>
          }
          imageSrc={newGame.imageSrc}
          imageAlt={newGame.imageAlt}
          stores={newGame.stores}
          detailsHref={`/games/${newGame.slug}`}
          imageClassName="h-28 w-28"
          priorityImage
        />
      </div>

      <div className="my-8">
        <h2 className="mb-4 text-xl font-semibold tracking-tighter">
          Latest Studio Updates
        </h2>
        <BlogPosts />
      </div>
    </section>
  )
}
