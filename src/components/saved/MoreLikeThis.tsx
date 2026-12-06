import { useEffect, useState } from 'react'
import { createServerFn } from '@tanstack/react-start'
import {
  searchPropertiesByText,
  type PropertyMatch,
} from '../../lib/property-search'
import type { SavedProperty } from '../../types/saved-property'

type MoreLikeThisProps = {
  saved: SavedProperty
}

const MAX_SIMILAR = 3

function listingQueryText(saved: SavedProperty): string {
  const title = saved.listing.title.trim()
  const description = (saved.listing.description ?? '').trim()
  return [title, description].filter(Boolean).join('\n\n')
}

/**
 * Thin server forwarder: same export Sprint 5 already uses.
 * Does not query saved_properties. Does not define match_properties.
 */
const loadSimilarListings = createServerFn({ method: 'POST' })
  .validator((input: unknown) => input)
  .handler(async ({ data }): Promise<PropertyMatch[]> => {
    const record =
      data !== null && typeof data === 'object'
        ? (data as { query?: unknown; excludeId?: unknown })
        : {}
    const query = typeof record.query === 'string' ? record.query.trim() : ''
    const excludeId =
      typeof record.excludeId === 'string' ? record.excludeId.trim() : ''
    if (!query) return []

    const matches = await searchPropertiesByText(query, MAX_SIMILAR + 1)
    return matches.filter((row) => row.id !== excludeId).slice(0, MAX_SIMILAR)
  })

export function MoreLikeThis({ saved }: MoreLikeThisProps) {
  const propertyId = saved.property_id
  const query = listingQueryText(saved)
  const [items, setItems] = useState<PropertyMatch[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  useEffect(() => {
    let ignore = false

    async function loadSimilar() {
      if (!propertyId || !query) {
        if (!ignore) {
          setItems([])
          setStatus('ready')
        }
        return
      }

      try {
        const matches = await loadSimilarListings({
          data: { query, excludeId: propertyId },
        })
        const others = matches
          .filter((row) => row.id !== propertyId)
          .slice(0, MAX_SIMILAR)
        if (!ignore) {
          setItems(others)
          setStatus('ready')
        }
      } catch {
        if (!ignore) {
          setStatus('error')
        }
      }
    }

    setStatus('loading')
    void loadSimilar()
    return () => {
      ignore = true
    }
  }, [propertyId, query])

  if (status === 'loading') {
    return <p>Looking for similar listings…</p>
  }

  if (status === 'error') {
    return <p>Similar listings could not be loaded. Try again later.</p>
  }

  if (items.length === 0) {
    return <p>No similar listings yet.</p>
  }

  return (
    <section>
      <h2>More like this</h2>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.title}
            {item.city ? ` · ${item.city}` : ''}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default MoreLikeThis
