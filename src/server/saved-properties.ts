/**
 * Server-only shortlist for saved_properties.
 * Session from getSession(); owner column from session.user.id only.
 * Queries use createServerSupabaseClient({ accessToken }) so RLS applies.
 * Do not import the browser client. Do not use a service-role key here.
 */
import { createServerFn } from '@tanstack/react-start'
import { getSession } from '../lib/auth/session.server'
import { catalogListingById } from '../lib/catalog-listings'
import { createServerSupabaseClient } from '../lib/supabase/server'
import type { SavedProperty } from '../types'

export function savedRowBelongsToUser(
  rowUserId: string | null | undefined,
  sessionUserId: string | null | undefined,
): boolean {
  if (typeof rowUserId !== 'string' || rowUserId.length === 0) return false
  if (typeof sessionUserId !== 'string' || sessionUserId.length === 0) return false
  return rowUserId === sessionUserId
}

type SavedRow = {
  id: string
  user_id: string
  property_id: string
  created_at: string
}

const SAVED_COLUMNS = 'id, user_id, property_id, created_at' as const

/**
 * DATABASE fields come from saved_properties.
 * SCREEN listing fields are copied from the existing public.properties catalog
 * (sample seed ids used by /search). They are not shortlist columns.
 */
function toSavedProperty(row: SavedRow): SavedProperty {
  const listing = catalogListingById(row.property_id)
  return {
    id: row.id,
    user_id: row.user_id,
    property_id: row.property_id,
    created_at: row.created_at,
    listing: {
      title: listing?.title ?? '',
      description: listing?.description ?? null,
      location: listing?.location ?? null,
    },
  }
}

function asSavedRow(data: unknown): SavedRow | null {
  if (data === null || typeof data !== 'object') return null
  const row = data as Partial<SavedRow>
  if (
    typeof row.id !== 'string' ||
    typeof row.user_id !== 'string' ||
    typeof row.property_id !== 'string' ||
    typeof row.created_at !== 'string'
  ) {
    return null
  }
  return {
    id: row.id,
    user_id: row.user_id,
    property_id: row.property_id,
    created_at: row.created_at,
  }
}

function asSavedRows(data: unknown): SavedRow[] {
  if (!Array.isArray(data)) return []
  return data.flatMap((row) => {
    const parsed = asSavedRow(row)
    return parsed ? [parsed] : []
  })
}

export type ListSavedResult =
  | { ok: true; items: SavedProperty[] }
  | { ok: false; error: string }

export type SavePropertyResult =
  | { ok: true; saved: SavedProperty }
  | { ok: false; error: string }

export type RemoveSavedResult =
  | { ok: true; removed: boolean }
  | { ok: false; error: string }

async function requireSavedSession() {
  const session = await getSession()
  if (!session?.user?.id || !session.access_token) {
    return null
  }
  return session
}

function savedClient(accessToken: string) {
  return createServerSupabaseClient({ accessToken })
}

/**
 * saved_properties is not in the generated Database type yet.
 * Cast stays in this file so we do not add a client or edit supabase types.
 */
function savedPropertiesTable(accessToken: string) {
  return savedClient(accessToken).from('saved_properties' as never)
}

function propertyIdFromBrowser(input: unknown): { ok: true; propertyId: string } | { ok: false; error: string } {
  if (input !== null && typeof input === 'object') {
    const record = input as { userId?: unknown; user_id?: unknown; propertyId?: unknown }
    if (record.userId != null && record.userId !== '') {
      return { ok: false, error: 'Do not send a user id from the browser.' }
    }
    if (record.user_id != null && record.user_id !== '') {
      return { ok: false, error: 'Do not send a user id from the browser.' }
    }
    const propertyId = typeof record.propertyId === 'string' ? record.propertyId.trim() : ''
    if (!propertyId) {
      return { ok: false, error: 'A property id is required.' }
    }
    return { ok: true, propertyId }
  }
  return { ok: false, error: 'A property id is required.' }
}

export const listSavedProperties = createServerFn({ method: 'GET' }).handler(
  async (): Promise<ListSavedResult> => {
    const session = await requireSavedSession()
    if (!session) {
      return { ok: false, error: 'Sign in required.' }
    }

    const { data, error } = await savedPropertiesTable(session.access_token)
      .select(SAVED_COLUMNS)
      .eq('user_id', session.user.id)
      .order('created_at', { ascending: false })

    if (error) return { ok: false, error: 'Could not load your saved properties.' }

    const items = asSavedRows(data)
      .filter((row) => savedRowBelongsToUser(row.user_id, session.user.id))
      .map((row) => toSavedProperty(row))

    return { ok: true, items }
  },
)

export const saveProperty = createServerFn({ method: 'POST' })
  .validator((input: unknown) => input)
  .handler(async ({ data }): Promise<SavePropertyResult> => {
    const property = propertyIdFromBrowser(data)
    if (!property.ok) return property

    const session = await requireSavedSession()
    if (!session) {
      return { ok: false, error: 'Sign in required.' }
    }

    const table = savedPropertiesTable(session.access_token)
    const { data: existing, error: readError } = await table
      .select(SAVED_COLUMNS)
      .eq('user_id', session.user.id)
      .eq('property_id', property.propertyId)
      .maybeSingle()

    const existingRow = asSavedRow(existing)
    if (readError) return { ok: false, error: 'Could not check your shortlist.' }
    if (existingRow && savedRowBelongsToUser(existingRow.user_id, session.user.id)) {
      return { ok: true, saved: toSavedProperty(existingRow) }
    }

    const { data: inserted, error: insertError } = await table
      .insert({ user_id: session.user.id, property_id: property.propertyId } as never)
      .select(SAVED_COLUMNS)
      .single()

    if (insertError) {
      const { data: again } = await table
        .select(SAVED_COLUMNS)
        .eq('user_id', session.user.id)
        .eq('property_id', property.propertyId)
        .maybeSingle()
      const againRow = asSavedRow(again)
      if (againRow && savedRowBelongsToUser(againRow.user_id, session.user.id)) {
        return { ok: true, saved: toSavedProperty(againRow) }
      }
      return { ok: false, error: 'Could not save this property.' }
    }

    const insertedRow = asSavedRow(inserted)
    if (!insertedRow || !savedRowBelongsToUser(insertedRow.user_id, session.user.id)) {
      return { ok: false, error: 'Could not save this property.' }
    }
    return { ok: true, saved: toSavedProperty(insertedRow) }
  })

export const removeSavedProperty = createServerFn({ method: 'POST' })
  .validator((input: unknown) => input)
  .handler(async ({ data }): Promise<RemoveSavedResult> => {
    const property = propertyIdFromBrowser(data)
    if (!property.ok) return property

    const session = await requireSavedSession()
    if (!session) {
      return { ok: false, error: 'Sign in required.' }
    }

    const table = savedPropertiesTable(session.access_token)
    const { data: existing, error: readError } = await table
      .select(SAVED_COLUMNS)
      .eq('user_id', session.user.id)
      .eq('property_id', property.propertyId)
      .maybeSingle()

    const existingRow = asSavedRow(existing)
    if (readError) return { ok: false, error: 'Could not check your shortlist.' }
    if (!existingRow) return { ok: true, removed: false }
    if (!savedRowBelongsToUser(existingRow.user_id, session.user.id)) {
      return { ok: false, error: 'You can only remove your own saved property.' }
    }

    const { error: deleteError } = await table
      .delete()
      .eq('id', existingRow.id)
      .eq('user_id', session.user.id)

    if (deleteError) return { ok: false, error: 'Could not remove this property.' }
    return { ok: true, removed: true }
  })
