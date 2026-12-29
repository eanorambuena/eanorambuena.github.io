import { useEffect, useState } from 'react'

// Id of the section that is at the middle of the screen.
export function useActiveSection(ids) {
  const [active, setActive] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.filter((entry) => entry.isIntersecting).forEach((entry) => setActive(entry.target.id)),
      { rootMargin: '-40% 0px -55% 0px' }
    )
    ids.map((id) => document.getElementById(id)).filter(Boolean).forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return [active, setActive]
}
