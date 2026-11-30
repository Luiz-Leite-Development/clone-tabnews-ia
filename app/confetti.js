'use client'

import { useEffect, useState } from 'react'
import ReactConfetti from 'react-confetti'

export default function Confetti() {
  const [size, setSize] = useState({ width: 0, height: 0 })
  const [active, setActive] = useState(true)

  useEffect(() => {
    const updateSize = () => {
      setSize({ width: window.innerWidth, height: window.innerHeight })
    }

    updateSize()
    window.addEventListener('resize', updateSize)

    const timer = window.setTimeout(() => setActive(false), 8000)

    return () => {
      window.removeEventListener('resize', updateSize)
      window.clearTimeout(timer)
    }
  }, [])

  if (!size.width || !size.height) return null

  return (
    <ReactConfetti
      width={size.width}
      height={size.height}
      numberOfPieces={active ? 220 : 0}
      recycle={active}
    />
  )
}
