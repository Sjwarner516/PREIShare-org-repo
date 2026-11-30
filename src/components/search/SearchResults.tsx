import { SavePropertyButton } from '../listings/SavePropertyButton'

export type SearchHit = {
  id: string
  title: string
  description: string | null
  city?: string | null
  similarity: number
}

export function SearchResults({ results }: { results: SearchHit[] }) {
  if (results.length === 0) {
    return null
  }

  return (
    <ol className="mt-6 list-decimal space-y-4 pl-5">
      {results.map((hit) => (
        <li key={hit.id} className="text-[var(--sea-ink)]">
          <strong>{hit.title}</strong>
          {hit.city ? (
            <div className="text-sm text-[var(--sea-ink-soft)]">{hit.city}</div>
          ) : null}
          <div className="text-[var(--sea-ink-soft)]">
            {snippet(hit.description ?? '')}
          </div>
          <div className="text-sm">
            Similarity:{' '}
            {typeof hit.similarity === 'number' ? hit.similarity.toFixed(3) : '—'}
          </div>
          <SavePropertyButton propertyId={hit.id} initiallySaved={false} />
        </li>
      ))}
    </ol>
  )
}

function snippet(text: string, max = 160) {
  const trimmed = text.trim()
  if (trimmed.length <= max) return trimmed
  return `${trimmed.slice(0, max).trimEnd()}…`
}
