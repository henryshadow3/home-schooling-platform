"use client"

import { useEffect, useState } from "react"

interface Particle {
  id: number
  x: number
  y: number
  size: number
  color: string
  duration: number
  delay: number
  type: "circle" | "star" | "diamond"
}

const colors = [
  "rgba(236, 72, 153, 0.6)", // pink
  "rgba(139, 92, 246, 0.6)", // purple  
  "rgba(59, 130, 246, 0.6)", // blue
  "rgba(34, 197, 94, 0.6)",  // green
  "rgba(251, 146, 60, 0.6)", // orange
  "rgba(250, 204, 21, 0.6)", // yellow
]

export function Particles({ count = 50 }: { count?: number }) {
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    const newParticles: Particle[] = []
    for (let i = 0; i < count; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 15 + 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        duration: Math.random() * 10 + 5,
        delay: Math.random() * 5,
        type: ["circle", "star", "diamond"][Math.floor(Math.random() * 3)] as "circle" | "star" | "diamond"
      })
    }
    setParticles(newParticles)
  }, [count])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute animate-float"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animationDuration: `${particle.duration}s`,
            animationDelay: `${particle.delay}s`,
          }}
        >
          {particle.type === "circle" && (
            <div
              className="w-full h-full rounded-full animate-pulse-glow"
              style={{ backgroundColor: particle.color }}
            />
          )}
          {particle.type === "star" && (
            <svg viewBox="0 0 24 24" className="w-full h-full animate-pulse-glow">
              <path
                fill={particle.color}
                d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
              />
            </svg>
          )}
          {particle.type === "diamond" && (
            <div
              className="w-full h-full rotate-45 animate-pulse-glow"
              style={{ backgroundColor: particle.color }}
            />
          )}
        </div>
      ))}
    </div>
  )
}
