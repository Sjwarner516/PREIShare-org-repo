import { describe, expect, it } from 'vitest'
import { catalogListingById, listingQueryText } from '../lib/catalog-listings'
import { savedRowBelongsToUser } from './saved-properties'

describe('savedRowBelongsToUser', () => {
  it('returns true when both user ids are present and equal', () => {
    expect(savedRowBelongsToUser('user-a', 'user-a')).toBe(true)
  })

  it('returns false when the ids belong to different investors', () => {
    expect(savedRowBelongsToUser('user-a', 'user-b')).toBe(false)
  })

  it('returns false when the signed-in id is missing', () => {
    expect(savedRowBelongsToUser('user-a', null)).toBe(false)
    expect(savedRowBelongsToUser('user-a', undefined)).toBe(false)
    expect(savedRowBelongsToUser('user-a', '')).toBe(false)
  })

  it('returns false when the row user id is missing', () => {
    expect(savedRowBelongsToUser(null, 'user-a')).toBe(false)
    expect(savedRowBelongsToUser(undefined, 'user-a')).toBe(false)
    expect(savedRowBelongsToUser('', 'user-a')).toBe(false)
  })
})

describe('shortlist listing hydrate for More Like This', () => {
  it('builds a non-empty query from a catalog properties id', () => {
    const listing = catalogListingById('33333333-3333-4333-8333-333333333333')
    expect(listing).not.toBeNull()
    expect(listingQueryText(listing!)).toContain('Three-bed house')
  })
})
