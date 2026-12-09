import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <main className="page-wrap px-4 py-10 sm:py-12">
      <section className="island-shell rounded-2xl p-6 sm:p-8">
        <p className="island-kicker mb-2">PREIshare</p>
        <h1 className="display-title mb-3 text-4xl font-bold text-[var(--sea-ink)] sm:text-5xl">
          Clear property intelligence for investors
        </h1>
        <p className="m-0 max-w-3xl text-base leading-8 text-[var(--sea-ink-soft)]">
          Search listings by meaning, sign in, and keep a private shortlist.
          Each saved row belongs to the signed-in account. Another investor
          cannot open it, because the database only returns that person’s rows.
        </p>
        <p className="mt-6">
          <Link to="/search">Search properties</Link>
          {' · '}
          <Link to="/saved">Saved shortlist</Link>
          {' · '}
          <Link to="/login">Sign in</Link>
          {' · '}
          <Link to="/dashboard">Investor dashboard</Link>
        </p>
      </section>
    </main>
  )
}
