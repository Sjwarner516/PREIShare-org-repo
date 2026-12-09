import { useState } from 'react'
import {
  removeSavedProperty,
  saveProperty,
} from '../../server/saved-properties'

type SavePropertyButtonProps = {
  propertyId: string
  initiallySaved: boolean
}

const FAILURE_MESSAGE =
  'We could not update your shortlist. Nothing was changed. Please try again.'

export function SavePropertyButton({
  propertyId,
  initiallySaved,
}: SavePropertyButtonProps) {
  const [saved, setSaved] = useState(initiallySaved)
  const [pending, setPending] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  async function onClick() {
    if (pending || !propertyId) return
    setPending(true)
    setErrorMessage('')
    try {
      if (saved) {
        const result = await removeSavedProperty({ data: { propertyId } })
        if (!result.ok) {
          setErrorMessage(FAILURE_MESSAGE)
          return
        }
        setSaved(false)
      } else {
        const result = await saveProperty({ data: { propertyId } })
        if (!result.ok) {
          setErrorMessage(FAILURE_MESSAGE)
          return
        }
        setSaved(true)
      }
    } catch {
      setErrorMessage(FAILURE_MESSAGE)
    } finally {
      setPending(false)
    }
  }

  let label = saved ? 'Saved' : 'Save'
  if (pending) {
    label = saved ? 'Removing…' : 'Saving…'
  }

  return (
    <div>
      <button
        type="button"
        onClick={onClick}
        disabled={pending}
        aria-pressed={saved}
        aria-busy={pending}
        className="mt-2 rounded-full border border-[var(--chip-line)] bg-[var(--chip-bg)] px-3 py-1.5 text-sm font-semibold text-[var(--sea-ink)] disabled:opacity-60"
      >
        {label}
      </button>
      {errorMessage ? <p role="alert">{errorMessage}</p> : null}
    </div>
  )
}
