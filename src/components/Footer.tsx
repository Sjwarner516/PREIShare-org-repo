import { Link } from '@tanstack/react-router'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-20 border-t border-[var(--line)] px-4 pb-14 pt-10 text-[var(--sea-ink-soft)]">
      <div className="page-wrap flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <p className="m-0 text-sm">
          &copy; {year} PREIshare. Sydni Warner. All rights reserved.
        </p>
        <p className="island-kicker m-0">
          Private investor shortlists and meaning-ranked search
        </p>
      </div>
      <nav
        className="page-wrap mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm font-semibold"
        aria-label="PREIshare footer"
      >
        <Link to="/search" className="text-[var(--sea-ink-soft)] no-underline hover:text-[var(--sea-ink)]">
          Search
        </Link>
        <Link to="/saved" className="text-[var(--sea-ink-soft)] no-underline hover:text-[var(--sea-ink)]">
          Saved
        </Link>
        <Link to="/login" className="text-[var(--sea-ink-soft)] no-underline hover:text-[var(--sea-ink)]">
          Sign in
        </Link>
        <Link to="/about" className="text-[var(--sea-ink-soft)] no-underline hover:text-[var(--sea-ink)]">
          About
        </Link>
      </nav>
    </footer>
  )
}
