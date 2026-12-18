'use client'

import { useEffect, useState } from 'react'

export default function Confetti() {
  const [size, setSize] = useState({ width: 0, height: 0 })
  const [ConfettiCanvas, setConfettiCanvas] = useState(null)

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (reducedMotion) return

    const updateSize = () => {
      setSize({ width: window.innerWidth, height: window.innerHeight })
    }

    updateSize()
    window.addEventListener('resize', updateSize)

    let cancelled = false
    const timer = window.setTimeout(async () => {
      try {
        const confettiModule = await import('react-confetti')
        if (!cancelled) setConfettiCanvas(() => confettiModule.default)
      } catch {
        // O efeito é decorativo; a página continua funcional sem ele.
      }
    }, 1200)

    return () => {
      cancelled = true
      window.removeEventListener('resize', updateSize)
      window.clearTimeout(timer)
    }
  }, [])

  if (!ConfettiCanvas || !size.width || !size.height) return null

  return (
    <ConfettiCanvas
      width={size.width}
      height={size.height}
      numberOfPieces={100}
      recycle={false}
    />
  )
}
