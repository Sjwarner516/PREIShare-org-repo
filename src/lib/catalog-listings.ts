/**
 * Catalog display fields for public.properties ids (sample seed + search hits).
 * saved_properties.property_id references this catalog, not property_listings.
 */
import sampleFile from '../../data/sample-properties.json' with { type: 'json' }

type SampleProperty = {
  id: string
  title: string
  description?: string | null
  city?: string | null
}

type SampleFile = {
  properties: SampleProperty[]
}

const samples = sampleFile as SampleFile

export type CatalogListingFields = {
  title: string
  description: string | null
  location: string | null
}

export function catalogListingById(
  propertyId: string,
): CatalogListingFields | null {
  const id = propertyId.trim()
  if (!id) return null
  const row = samples.properties.find((property) => property.id === id)
  if (!row) return null
  return {
    title: row.title,
    description: row.description ?? null,
    location: row.city ?? null,
  }
}

export function listingQueryText(listing: {
  title: string
  description: string | null
}): string {
  const title = listing.title.trim()
  const description = (listing.description ?? '').trim()
  return [title, description].filter(Boolean).join('\n\n')
}
