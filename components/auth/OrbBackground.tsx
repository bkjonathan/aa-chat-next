'use client'

import { motion } from 'framer-motion'

interface Orb {
  color: string
  size: number
  initialX: string
  initialY: string
  animateX: string[]
  animateY: string[]
  duration: number
  blur: number
  opacity: number
}

const orbs: Orb[] = [
  {
    color: '#6366f1',
    size: 500,
    initialX: '-15%',
    initialY: '-20%',
    animateX: ['-15%', '-8%', '-20%', '-15%'],
    animateY: ['-20%', '-10%', '-25%', '-20%'],
    duration: 18,
    blur: 80,
    opacity: 0.4,
  },
  {
    color: '#8b5cf6',
    size: 380,
    initialX: '60%',
    initialY: '55%',
    animateX: ['60%', '65%', '55%', '60%'],
    animateY: ['55%', '48%', '60%', '55%'],
    duration: 22,
    blur: 70,
    opacity: 0.35,
  },
  {
    color: '#06b6d4',
    size: 300,
    initialX: '75%',
    initialY: '-10%',
    animateX: ['75%', '70%', '80%', '75%'],
    animateY: ['-10%', '-5%', '-15%', '-10%'],
    duration: 16,
    blur: 60,
    opacity: 0.3,
  },
  {
    color: '#a855f7',
    size: 250,
    initialX: '10%',
    initialY: '70%',
    animateX: ['10%', '15%', '5%', '10%'],
    animateY: ['70%', '65%', '75%', '70%'],
    duration: 20,
    blur: 65,
    opacity: 0.25,
  },
]

export function OrbBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: orb.size,
            height: orb.size,
            background: orb.color,
            filter: `blur(${orb.blur}px)`,
            opacity: orb.opacity,
            left: orb.initialX,
            top: orb.initialY,
          }}
          animate={{
            left: orb.animateX,
            top: orb.animateY,
          }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Noise grain overlay for texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '128px 128px',
        }}
      />
    </div>
  )
}
