"use client"

import { useEffect, useRef } from "react"

export default function TechStack() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    const centerX = canvas.width / 2
    const centerY = canvas.height / 2
    const radius = Math.min(canvas.width, canvas.height) / 3

    const categories = [
      { name: "Frontend", angle: 0, color: "#3B82F6" },
      { name: "Backend", angle: Math.PI / 2, color: "#A855F7" },
      { name: "AI & Data", angle: Math.PI, color: "#EC4899" },
      { name: "Tools", angle: (3 * Math.PI) / 2, color: "#00F5D4" },
    ]

    const animate = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw orbits with glow
      categories.forEach((cat) => {
        ctx.strokeStyle = `${cat.color}30`
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2)
        ctx.stroke()

        // Orbit glow
        ctx.strokeStyle = `${cat.color}10`
        ctx.lineWidth = 8
        ctx.beginPath()
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2)
        ctx.stroke()
      })

      // Draw center core with enhanced glow
      const coreGradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 40)
      coreGradient.addColorStop(0, "rgba(59, 130, 246, 1)")
      coreGradient.addColorStop(0.5, "rgba(168, 85, 247, 0.6)")
      coreGradient.addColorStop(1, "rgba(168, 85, 247, 0.2)")
      ctx.fillStyle = coreGradient
      ctx.beginPath()
      ctx.arc(centerX, centerY, 40, 0, Math.PI * 2)
      ctx.fill()

      // Core glow
      const glowGradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 60)
      glowGradient.addColorStop(0, "rgba(59, 130, 246, 0.3)")
      glowGradient.addColorStop(1, "rgba(59, 130, 246, 0)")
      ctx.fillStyle = glowGradient
      ctx.beginPath()
      ctx.arc(centerX, centerY, 60, 0, Math.PI * 2)
      ctx.fill()

      ctx.fillStyle = "#EAEAEA"
      ctx.font = "bold 14px Arial"
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      ctx.fillText("AI", centerX, centerY)

      // Draw category nodes with enhanced animation
      categories.forEach((cat, index) => {
        const x = centerX + Math.cos(cat.angle + time * 0.00015) * radius
        const y = centerY + Math.sin(cat.angle + time * 0.00015) * radius

        // Enhanced glow
        const glowGradient = ctx.createRadialGradient(x, y, 0, x, y, 35)
        glowGradient.addColorStop(0, `${cat.color}60`)
        glowGradient.addColorStop(1, `${cat.color}00`)
        ctx.fillStyle = glowGradient
        ctx.beginPath()
        ctx.arc(x, y, 35, 0, Math.PI * 2)
        ctx.fill()

        // Node
        ctx.fillStyle = cat.color
        ctx.beginPath()
        ctx.arc(x, y, 14, 0, Math.PI * 2)
        ctx.fill()

        // Inner glow
        ctx.fillStyle = "rgba(255, 255, 255, 0.3)"
        ctx.beginPath()
        ctx.arc(x, y, 10, 0, Math.PI * 2)
        ctx.fill()

        // Label
        ctx.fillStyle = "#EAEAEA"
        ctx.font = "bold 11px Arial"
        ctx.textAlign = "center"
        ctx.textBaseline = "middle"
        ctx.fillText(cat.name, x, y + 40)
      })

      requestAnimationFrame(animate)
    }

    requestAnimationFrame(animate)
  }, [])

  const techItems = {
    Frontend: ["React", "Next.js", "Tailwind", "TypeScript"],
    Backend: ["Node.js", "Express", "Supabase", "Firebase"],
    "AI & Data": ["Python", "TensorFlow", "OpenAI", "Pandas"],
    Tools: ["GitHub", "Figma", "VS Code", "Notion"],
  }

  return (
    <section className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-300 to-pink-300 bg-clip-text text-transparent">
          Tech Stack
        </h2>

        {/* Canvas for orbiting animation */}
        <canvas
          ref={canvasRef}
          className="w-full h-64 mb-16 opacity-70 hover:opacity-100 transition-opacity duration-300"
        />

        {/* Tech categories grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.entries(techItems).map(([category, items]) => (
            <div
              key={category}
              className="group p-6 rounded-xl backdrop-blur-md bg-white/5 border border-white/10 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20 transform hover:scale-105 hover:-translate-y-2"
            >
              <h3 className="text-lg font-bold text-cyan-300 mb-4 group-hover:text-cyan-200 transition-colors">
                {category}
              </h3>
              <ul className="space-y-2">
                {items.map((item, i) => (
                  <li
                    key={i}
                    className="text-slate-300 text-sm flex items-center gap-2 group-hover:text-slate-200 transition-colors duration-300"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 group-hover:scale-150 transition-transform duration-300" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
