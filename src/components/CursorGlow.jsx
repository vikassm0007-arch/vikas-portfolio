import { useEffect, useRef, useState } from 'react'

export default function CursorGlow() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current

    let dotX = 0, dotY = 0
    let ringX = 0, ringY = 0
    let animId

    const onMouseMove = (e) => {
      dotX = e.clientX
      dotY = e.clientY
    }

    const onMouseEnter = () => setHovering(true)
    const onMouseLeave = () => setHovering(false)

    // Add hover listeners to all interactive elements
    const interactives = document.querySelectorAll('a, button, [data-hover]')
    interactives.forEach(el => {
      el.addEventListener('mouseenter', onMouseEnter)
      el.addEventListener('mouseleave', onMouseLeave)
    })

    let obs
    if (typeof MutationObserver !== 'undefined') {
      obs = new MutationObserver(() => {
        const els = document.querySelectorAll('a, button, [data-hover]')
        els.forEach(el => {
          el.removeEventListener('mouseenter', onMouseEnter)
          el.removeEventListener('mouseleave', onMouseLeave)
          el.addEventListener('mouseenter', onMouseEnter)
          el.addEventListener('mouseleave', onMouseLeave)
        })
      })
      obs.observe(document.body, { childList: true, subtree: true })
    }

    function animate() {
      // Dot follows mouse directly
      dot.style.left = dotX + 'px'
      dot.style.top = dotY + 'px'

      // Ring lags behind with lerp
      ringX += (dotX - ringX) * 0.12
      ringY += (dotY - ringY) * 0.12
      ring.style.left = ringX + 'px'
      ring.style.top = ringY + 'px'

      animId = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMouseMove)
    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', onMouseMove)
      if (obs) obs.disconnect()
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className={`cursor-ring ${hovering ? 'hovering' : ''}`} />
    </>
  )
}
