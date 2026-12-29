// Moves a strip sideways forever. Its content has to be there twice, so the jump back is not seen.
// It rests while the pointer is over it, and stops when the visitor leaves the page.
export function startMarquee(id, pixelsPerFrame) {
  const track = document.getElementById(id)
  if (!track) return
  const half = track.scrollWidth / 2
  let position = 0
  let speed = pixelsPerFrame

  function step() {
    if (!track.isConnected) return
    position -= speed
    if (position <= -half) position = 0
    track.style.transform = `translateX(${position}px)`
    requestAnimationFrame(step)
  }
  requestAnimationFrame(step)

  track.addEventListener('mouseenter', () => { speed = 0 })
  track.addEventListener('mouseleave', () => { speed = pixelsPerFrame })
}
