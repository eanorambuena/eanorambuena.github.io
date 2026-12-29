import { useEffect, useState } from 'react'

const SCROLLED_AFTER_PX = 60

// Whether the page has left its top, and how much of it has been read (0 to 100).
export function useScrollPosition() {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      setScrolled(window.scrollY > SCROLLED_AFTER_PX)
      setProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return { scrolled, progress }
}
