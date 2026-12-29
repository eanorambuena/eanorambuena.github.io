import { useEffect, useRef } from 'react'

// Bandcamp and Instagram don't tell when their players start or stop. The first click inside
// the embed counts as the start, and the end comes when the length of the track has gone by.
// Returns the ref for the iframe.
export function useEmbedPlayback(seconds, { onStart, onEnd }) {
  const frameRef = useRef(null)
  const handlers = useRef()
  handlers.current = { onStart, onEnd }

  useEffect(() => {
    if (!seconds) return
    let timer
    const onBlur = () => {
      if (timer || document.activeElement !== frameRef.current) return
      handlers.current.onStart?.()
      timer = setTimeout(() => {
        timer = undefined
        handlers.current.onEnd()
      }, (seconds + 1) * 1000)
    }
    window.addEventListener('blur', onBlur)
    return () => {
      window.removeEventListener('blur', onBlur)
      clearTimeout(timer)
    }
  }, [seconds])

  return frameRef
}
