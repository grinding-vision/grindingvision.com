import Image from 'next/image'
import Link from 'next/link'

export type StoreLink = {
  label: string
  href?: string
  iconSrc?: string
}

function StoreBadgeButton({ label, href, iconSrc }: StoreLink) {
  const base =
    'inline-flex items-center justify-center rounded-md border border-neutral-200 dark:border-neutral-800 transition-colors overflow-hidden'
  const enabled =
    'hover:bg-neutral-50 dark:hover:bg-neutral-900 hover:border-neutral-300 dark:hover:border-neutral-700'
  const disabled = 'opacity-60 cursor-not-allowed'

  const content = iconSrc ? (
    <Image
      src={iconSrc}
      alt={label}
      width={160}
      height={48}
      className="h-10 w-auto"
    />
  ) : (
    <span className="px-3 py-2 text-sm">{label}</span>
  )

  if (!href) {
    return (
      <span className={`${base} ${disabled}`} aria-disabled="true">
        {content}
      </span>
    )
  }

  return (
    <a
      className={`${base} ${enabled}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {content}
    </a>
  )
}

export function GameCard({
  title,
  description,
  imageSrc,
  imageAlt,
  stores,
  detailsHref,
  imageClassName = 'h-36 w-36',
  priorityImage = false,
}: {
  title: string
  description: React.ReactNode
  imageSrc: string
  imageAlt: string
  stores: StoreLink[]
  detailsHref?: string
  imageClassName?: string
  priorityImage?: boolean
}) {
  return (
    <article className="rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <Image
          src={imageSrc}
          alt={imageAlt}
          width={256}
          height={256}
          className={`${imageClassName} rounded-lg object-cover border border-neutral-200 dark:border-neutral-800`}
          priority={priorityImage}
        />

        <div className="flex-1 min-w-0">
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="text-xl font-semibold tracking-tighter">
                {detailsHref ? (
                  <Link
                    href={detailsHref}
                    className="hover:underline underline-offset-4"
                  >
                    {title}
                  </Link>
                ) : (
                  title
                )}
              </h2>
              {detailsHref ? (
                <Link
                  href={detailsHref}
                  className="text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors"
                >
                  details →
                </Link>
              ) : null}
            </div>
            <p className="text-neutral-600 dark:text-neutral-400">
              {description}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {stores.map((s) => (
              <StoreBadgeButton
                key={s.label}
                label={s.label}
                href={s.href}
                iconSrc={s.iconSrc}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}

