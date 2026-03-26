import { useEffect, useState } from 'react'
import { motion, useSpring } from 'framer-motion'

export const CursorGlow = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  
  const springConfig = { damping: 25, stiffness: 150 }
  const x = useSpring(0, springConfig)
  const y = useSpring(0, springConfig)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [x, y])

  return (
    <motion.div 
      className="cursor-glow"
      style={{
        left: x,
        top: y,
      }}
    />
  )
}
