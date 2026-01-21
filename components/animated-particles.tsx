"use client"

interface Particle {
  id: number
  delay: number
  duration: number
  left: number
  top: number
  size: number
}

export default function AnimatedParticles({ particles = [] }: { particles?: Particle[] }) {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full bg-gradient-to-br from-primary to-accent"
          style={{
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            /* Changed animation to loop infinitely using 'infinite' keyword */
            animation:
              particle.id % 2 === 0
                ? `particle-float-up 2s ease-out infinite`
                : `particle-float-up-left 2s ease-out infinite`,
            animationDelay: `${particle.delay}s`,
            opacity: 0.6,
          }}
        />
      ))}
    </div>
  )
}
