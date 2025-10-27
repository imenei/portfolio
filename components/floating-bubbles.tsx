"use client"

import { useEffect, useRef, useState } from "react"
import { 
  SiReact, 
  SiNextdotjs, 
  SiPython, 
  SiGooglecolab, 
  SiSupabase, 
  SiFlutter, 
  SiDart, 
  SiMysql, 
  SiGithub, 
  SiPandas, 
  SiTensorflow, 
  SiTypescript, 
  SiTailwindcss,
  SiNumpy,
  SiPytorch,
  SiPostgresql,
  SiNodedotjs,
  SiMongodb,
  SiJavascript,
  SiDjango,
  SiFigma,
  SiAnaconda,
  SiJupyter,
  SiLinux,
  SiCplusplus
} from "react-icons/si"

interface Bubble {
  id: number
  x: number
  y: number
  size: number
  icon: JSX.Element
  label: string
  vx: number
  vy: number
  color: string
  glowColor: string
  rotation: number
  pulse: number
}

const TECH_ICONS = [
  { icon: <SiReact />, label: "React", color: "rgba(97, 218, 251, 0.15)", glowColor: "rgba(97, 218, 251, 0.6)" },
  { icon: <SiNextdotjs />, label: "Next.js", color: "rgba(0, 0, 0, 0.15)", glowColor: "rgba(100, 100, 100, 0.6)" },
  { icon: <SiPython />, label: "Python", color: "rgba(55, 118, 171, 0.15)", glowColor: "rgba(55, 118, 171, 0.6)" },
  { icon: <SiGooglecolab />, label: "Colab", color: "rgba(249, 187, 67, 0.15)", glowColor: "rgba(249, 187, 67, 0.6)" },
  { icon: <SiSupabase />, label: "Supabase", color: "rgba(60, 179, 113, 0.15)", glowColor: "rgba(60, 179, 113, 0.6)" },
  { icon: <SiFlutter />, label: "Flutter", color: "rgba(87, 194, 242, 0.15)", glowColor: "rgba(87, 194, 242, 0.6)" },
  { icon: <SiDart />, label: "Dart", color: "rgba(0, 163, 226, 0.15)", glowColor: "rgba(0, 163, 226, 0.6)" },
  { icon: <SiMysql />, label: "MySQL", color: "rgba(0, 117, 143, 0.15)", glowColor: "rgba(0, 117, 143, 0.6)" },
  { icon: <SiGithub />, label: "GitHub", color: "rgba(36, 41, 46, 0.15)", glowColor: "rgba(100, 100, 100, 0.6)" },
  { icon: <SiPandas />, label: "Pandas", color: "rgba(40, 86, 125, 0.15)", glowColor: "rgba(40, 86, 125, 0.6)" },
  { icon: <SiTensorflow />, label: "TensorFlow", color: "rgba(255, 107, 0, 0.15)", glowColor: "rgba(255, 107, 0, 0.6)" },
  { icon: <SiTypescript />, label: "TypeScript", color: "rgba(49, 120, 198, 0.15)", glowColor: "rgba(49, 120, 198, 0.6)" },
  { icon: <SiTailwindcss />, label: "Tailwind", color: "rgba(56, 189, 248, 0.15)", glowColor: "rgba(56, 189, 248, 0.6)" },
  { icon: <SiNumpy />, label: "NumPy", color: "rgba(76, 139, 245, 0.15)", glowColor: "rgba(76, 139, 245, 0.6)" },
  { icon: <SiPytorch />, label: "PyTorch", color: "rgba(238, 86, 59, 0.15)", glowColor: "rgba(238, 86, 59, 0.6)" },
  { icon: <SiPostgresql />, label: "PostgreSQL", color: "rgba(51, 103, 145, 0.15)", glowColor: "rgba(51, 103, 145, 0.6)" },
  { icon: <SiNodedotjs />, label: "Node.js", color: "rgba(104, 160, 99, 0.15)", glowColor: "rgba(104, 160, 99, 0.6)" },
  { icon: <SiMongodb />, label: "MongoDB", color: "rgba(71, 153, 72, 0.15)", glowColor: "rgba(71, 153, 72, 0.6)" },
  { icon: <SiJavascript />, label: "JavaScript", color: "rgba(247, 223, 30, 0.15)", glowColor: "rgba(247, 223, 30, 0.6)" },
  { icon: <SiDjango />, label: "Django", color: "rgba(9, 61, 44, 0.15)", glowColor: "rgba(9, 61, 44, 0.6)" },
  { icon: <SiFigma />, label: "Figma", color: "rgba(162, 89, 255, 0.15)", glowColor: "rgba(162, 89, 255, 0.6)" },
  { icon: <SiAnaconda />, label: "Anaconda", color: "rgba(68, 187, 95, 0.15)", glowColor: "rgba(68, 187, 95, 0.6)" },
  { icon: <SiJupyter />, label: "Jupyter", color: "rgba(250, 126, 53, 0.15)", glowColor: "rgba(250, 126, 53, 0.6)" },
  { icon: <SiCplusplus />, label: "C++", color: "rgba(0, 90, 156, 0.15)", glowColor: "rgba(0, 90, 156, 0.6)" },
  { icon: <SiLinux />, label: "Linux", color: "rgba(247, 142, 30, 0.15)", glowColor: "rgba(247, 142, 30, 0.6)" },
]

export default function FloatingBubbles() {
  const [bubbles, setBubbles] = useState<Bubble[]>([])
  const containerRef = useRef<HTMLDivElement>(null)
  const mouseRef = useRef({ x: 0, y: 0, isActive: false })

  useEffect(() => {
    const initBubbles = () => {
      if (!containerRef.current) return

      const width = window.innerWidth
      const height = window.innerHeight

      const newBubbles = TECH_ICONS.map((tech, i) => ({
        id: i,
        x: Math.random() * width,
        y: Math.random() * height,
        size: 60 + Math.random() * 40, // Cercles plus grands
        icon: tech.icon,
        label: tech.label,
        vx: (Math.random() - 0.5) * 4, // Plus rapide
        vy: (Math.random() - 0.5) * 4,
        color: tech.color,
        glowColor: tech.glowColor,
        rotation: Math.random() * 360,
        pulse: Math.random() * Math.PI * 2,
      }))

      setBubbles(newBubbles)
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY, isActive: true }
    }

    const handleMouseLeave = () => {
      mouseRef.current.isActive = false
    }

    const handleResize = () => {
      initBubbles()
    }

    window.addEventListener("mousemove", handleMouseMove)
    window.addEventListener("mouseleave", handleMouseLeave)
    window.addEventListener("resize", handleResize)
    initBubbles()

    const animate = () => {
      setBubbles(prevBubbles => {
        if (!containerRef.current) return prevBubbles

        const width = window.innerWidth
        const height = window.innerHeight
        const time = Date.now() * 0.001

        return prevBubbles.map((bubble, index) => {
          let newX = bubble.x + bubble.vx
          let newY = bubble.y + bubble.vy
          let newVx = bubble.vx
          let newVy = bubble.vy

          // Collision avec les bords
          if (newX - bubble.size < 0 || newX + bubble.size > width) {
            newVx *= -1.1 // Rebond énergique
          }
          if (newY - bubble.size < 0 || newY + bubble.size > height) {
            newVy *= -1.1
          }

          newX = Math.max(bubble.size, Math.min(width - bubble.size, newX))
          newY = Math.max(bubble.size, Math.min(height - bubble.size, newY))

          // Interaction avec la souris
          if (mouseRef.current.isActive) {
            const dx = mouseRef.current.x - newX
            const dy = mouseRef.current.y - newY
            const distance = Math.sqrt(dx * dx + dy * dy)
            const influenceRadius = 150

            if (distance < influenceRadius) {
              const force = (influenceRadius - distance) / influenceRadius
              const angle = Math.atan2(dy, dx)
              
              // Répulsion forte
              newVx -= Math.cos(angle) * force * 3
              newVy -= Math.sin(angle) * force * 3
            }
          }

          // Légère friction
          newVx *= 0.99
          newVy *= 0.99

          return {
            ...bubble,
            x: newX,
            y: newY,
            vx: newVx,
            vy: newVy,
            rotation: bubble.rotation + newVx * 0.3,
            pulse: bubble.pulse + 0.03,
          }
        })
      })

      requestAnimationFrame(animate)
    }

    const animationId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("mouseleave", handleMouseLeave)
      window.removeEventListener("resize", handleResize)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 pointer-events-none overflow-hidden bg-gradient-to-br from-gray-900 via-blue-900/20 to-purple-900/20"
    >
      {bubbles.map((bubble) => {
        const pulseScale = 1 + Math.sin(bubble.pulse) * 0.05
        const glowIntensity = 0.4 + Math.sin(bubble.pulse) * 0.2

        return (
          <div
            key={bubble.id}
            className="absolute pointer-events-none flex flex-col items-center justify-center"
            style={{
              left: `${bubble.x}px`,
              top: `${bubble.y}px`,
              transform: `translate(-50%, -50%) scale(${pulseScale})`,
            }}
          >
            {/* CERCLE PARFAIT */}
            <div
              className="flex items-center justify-center relative rounded-full" // rounded-full pour le cercle parfait
              style={{
                width: `${bubble.size}px`, // Diamètre = size
                height: `${bubble.size}px`, // Même valeur pour width et height = cercle parfait
                background: `
                  radial-gradient(circle at 30% 30%, 
                    rgba(255, 255, 255, 0.25) 0%,
                    ${bubble.color} 50%,
                    rgba(0, 0, 0, 0.1) 100%
                  )
                `,
                backdropFilter: 'blur(12px)',
                border: `1px solid rgba(255, 255, 255, 0.2)`,
                boxShadow: `
                  0 0 40px ${bubble.glowColor.replace('0.6', glowIntensity.toString())},
                  inset 0 4px 16px rgba(255, 255, 255, 0.15),
                  inset 0 -4px 16px rgba(0, 0, 0, 0.15)
                `,
                transform: `rotate(${bubble.rotation}deg)`,
              }}
            >
              {/* Reflet */}
              <div 
                className="absolute top-4 left-4 w-6 h-6 rounded-full bg-white/30 blur-sm"
              />
              
              {/* Icone */}
              <div 
                className="text-white relative z-10"
                style={{ 
                  fontSize: `${bubble.size * 0.4}px`, // Taille proportionnelle au cercle
                  transform: `rotate(${-bubble.rotation}deg)`,
                }}
              >
                {bubble.icon}
              </div>
            </div>
            
            {/* Label */}
            <div 
              className="px-3 py-1.5 mt-2 rounded-full backdrop-blur-md border border-white/10 bg-black/40"
              style={{
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
              }}
            >
              <span 
                className="text-white font-medium text-sm"
                style={{ 
                  textShadow: '0 1px 3px rgba(0,0,0,0.5)',
                }}
              >
                {bubble.label}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}