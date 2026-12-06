import { Link, createFileRoute, redirect } from '@tanstack/react-router'
import { MoreLikeThis } from '../components/saved/MoreLikeThis'
import { listSavedProperties } from '../server/saved-properties'
import { getCurrentUser } from '../server/auth'
import type { SavedProperty } from '../types/saved-property'

type SavedPageData = {
  saved: SavedProperty[]
}

export const Route = createFileRoute('/saved')({
  beforeLoad: async () => {
    const user = await getCurrentUser()
    if (!user) {
      throw redirect({ to: '/login' })
    }
  },
  loader: async (): Promise<SavedPageData> => {
    const result = await listSavedProperties()
    if (!result.ok) {
      throw new Error('Could not load saved properties.')
    }
    return { saved: result.items }
  },
  errorComponent: SavedError,
  component: SavedPage,
})

function SavedPage() {
  const { saved } = Route.useLoaderData()

  return (
    <main className="page-wrap px-4 py-10 sm:py-12">
      <section className="island-shell rounded-2xl p-6 sm:p-8">
        <p className="island-kicker mb-2">
          <Link to="/" className="text-[var(--sea-ink-soft)] no-underline">
            Home
          </Link>
          {' / '}
          Saved
        </p>
        <h1 className="display-title mb-3 text-4xl font-bold text-[var(--sea-ink)] sm:text-5xl">
          Saved properties
        </h1>

        {saved.length === 0 ? (
          <section>
            <p className="m-0 max-w-3xl text-base leading-8 text-[var(--sea-ink-soft)]">
              You have not saved any properties yet.
            </p>
            <p className="mt-4">
              <Link to="/search">Search properties</Link>
            </p>
          </section>
        ) : (
          <ul className="mt-6 list-none space-y-6 p-0">
            {saved.map((item) => (
              <li key={item.id} className="text-[var(--sea-ink)]">
                <p className="m-0 font-semibold">
                  {item.listing.title.trim() || 'Saved property'}
                </p>
                {item.listing.location ? (
                  <p className="m-0 text-sm text-[var(--sea-ink-soft)]">
                    {item.listing.location}
                  </p>
                ) : null}
                <MoreLikeThis saved={item} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}

function SavedError() {
  return (
    <main className="page-wrap px-4 py-10 sm:py-12">
      <section className="island-shell rounded-2xl p-6 sm:p-8">
        <h1 className="display-title mb-3 text-4xl font-bold text-[var(--sea-ink)] sm:text-5xl">
          Saved properties
        </h1>
        <p className="m-0 max-w-3xl text-base leading-8 text-[var(--sea-ink-soft)]">
          We could not load your shortlist. Please try again.
        </p>
      </section>
    </main>
  )
}
