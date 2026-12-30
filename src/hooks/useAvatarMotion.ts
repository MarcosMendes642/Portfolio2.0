import { useSyncExternalStore } from 'react'

const preference = '(prefers-reduced-motion: reduce)'
const event = 'avatar-motion-enabled'
let enabled = false

function subscribe(update: () => void) {
  const query = matchMedia(preference)
  function reset() {
    enabled = false
    update()
  }
  query.addEventListener('change', reset)
  window.addEventListener(event, update)
  return () => {
    query.removeEventListener('change', reset)
    window.removeEventListener(event, update)
  }
}

function reduced() {
  return !enabled && matchMedia(preference).matches
}

export function enableAvatarMotion() {
  enabled = true
  window.dispatchEvent(new Event(event))
}

export function useAvatarMotion() {
  return useSyncExternalStore(subscribe, reduced, () => true)
}
