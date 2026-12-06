import { describe, expect, it } from 'vitest'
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
