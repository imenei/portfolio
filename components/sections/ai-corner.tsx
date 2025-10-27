"use client"

import { useEffect, useRef, useState } from "react"

export default function AICorner() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const aiProjects = [
    {
      title: "Neural Style Transfer",
      description: "Transform images using deep learning models",
      icon: "🎨",
      color: "#FF2E63",
    },
    {
      title: "Text Generation",
      description: "Creative writing powered by language models",
      icon: "✍️",
      color: "#00F5D4",
    },
    {
      title: "Computer Vision",
      description: "Object detection and image analysis",
      icon: "👁️",
      color: "#3B82F6",
    },
    {
      title: "Recommendation Engine",
      description: "Personalized suggestions using ML",
      icon: "🎯",
      color: "#A855F7",
    },
  ]

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    interface Particle {
      x: number
      y: number
      vx: number
      vy: number
      life: number
      maxLife: number
      color: string
      size: number
    }

    const particles: Particle[] = []

    const createParticles = (x: number, y: number, color: string) => {
      for (let i = 0; i < 8; i++) {
        particles.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 4,
          vy: (Math.random() - 0.5) * 4 - 2,
          life: 1,
          maxLife: 1,
          color,
          size: Math.random() * 3 + 1,
        })
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Update and draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.1 // gravity
        p.life -= 0.02

        if (p.life <= 0) {
          particles.splice(i, 1)
          continue
        }

        ctx.globalAlpha = p.life
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.globalAlpha = 1

      // Draw connecting lines between particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 100) {
            ctx.strokeStyle = particles[i].color
            ctx.globalAlpha = (1 - distance / 100) * 0.3
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }

      ctx.globalAlpha = 1
      requestAnimationFrame(animate)
    }

    animate()

    // Create particles on mouse move
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top

      if (x > 0 && x < canvas.width && y > 0 && y < canvas.height) {
        const colors = ["#FF2E63", "#00F5D4", "#3B82F6", "#A855F7"]
        createParticles(x, y, colors[Math.floor(Math.random() * colors.length)])
      }
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <section className="relative py-20 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <canvas ref={canvasRef} className="absolute inset-0 pointer-events-auto opacity-40" />

        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 via-transparent to-purple-500/5 rounded-3xl" />
        </div>

        <div className="relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-cyan-300 to-purple-300 bg-clip-text text-transparent">
            AI Corner
          </h2>
          <p className="text-center text-slate-300 mb-16 max-w-2xl mx-auto">
            Exploring the intersection of artificial intelligence and creative design
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {aiProjects.map((project, index) => (
              <div
                key={index}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group relative p-8 rounded-xl backdrop-blur-md bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 hover:border-cyan-500/60 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20 cursor-pointer transform hover:scale-105"
              >
                <div
                  className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(circle at 50% 50%, ${project.color}20, transparent)`,
                  }}
                />

                <div className="relative z-10">
                  <div className="text-6xl mb-4 transform group-hover:scale-125 transition-transform duration-300">
                    {project.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-300 group-hover:to-purple-300 group-hover:bg-clip-text transition-all duration-300">
                    {project.title}
                  </h3>
                  <p className="text-slate-300 text-sm group-hover:text-slate-200 transition-colors duration-300">
                    {project.description}
                  </p>
                </div>

                <div
                  className="absolute inset-0 rounded-xl bg-gradient-to-r opacity-0 group-hover:opacity-20 transition-opacity duration-300 -z-10"
                  style={{
                    backgroundImage: `linear-gradient(to right, ${project.color}, ${project.color}80, transparent)`,
                  }}
                />

                <div
                  className="absolute top-0 right-0 w-2 h-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse"
                  style={{ backgroundColor: project.color }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
