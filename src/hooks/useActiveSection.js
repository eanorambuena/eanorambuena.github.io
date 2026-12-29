import { useEffect, useState } from 'react'

const READING_LINE = 0.45

// Id of the last section that has reached the middle of the screen, or '' above the first one.
function sectionAtReadingLine(ids) {
  const line = window.innerHeight * READING_LINE
  const reached = ids
    .map((id) => ({ id, top: document.getElementById(id)?.getBoundingClientRect().top }))
    .filter(({ top }) => top <= line)
    .sort((a, b) => b.top - a.top)
  return reached[0]?.id ?? ''
}

export function useActiveSection(ids) {
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setActive(sectionAtReadingLine(ids))
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return active
}
