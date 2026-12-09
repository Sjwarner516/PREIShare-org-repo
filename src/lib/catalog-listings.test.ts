import { describe, expect, it } from 'vitest'
import { catalogListingById, listingQueryText } from './catalog-listings'

describe('catalogListingById', () => {
  it('returns title and description for a public.properties sample id', () => {
    const listing = catalogListingById('11111111-1111-4111-8111-111111111111')
    expect(listing?.title).toBe('Cedar hideaway beside a private lake')
    expect(listing?.description).toMatch(/dock/)
    expect(listing?.location).toBe('Lakeview')
  })

  it('returns null for a property_listings-shaped id that is not in the catalog', () => {
    expect(catalogListingById('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa')).toBeNull()
  })
})

describe('listingQueryText', () => {
  it('returns an empty string when title and description are blank', () => {
    expect(listingQueryText({ title: '', description: null })).toBe('')
    expect(listingQueryText({ title: '   ', description: '  ' })).toBe('')
  })

  it('joins title and description so More Like This has a non-empty query', () => {
    const listing = catalogListingById('11111111-1111-4111-8111-111111111111')
    expect(listing).not.toBeNull()
    const query = listingQueryText(listing!)
    expect(query.length).toBeGreaterThan(20)
    expect(query).toContain('Cedar hideaway')
  })
})
