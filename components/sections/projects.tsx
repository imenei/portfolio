"use client"

import { useState } from "react"

export default function Projects() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const projects = [
    {
      title: "AI Chat Interface",
      stack: ["React", "Next.js", "OpenAI", "Tailwind"],
      description: "Intelligent conversational AI with real-time streaming responses.",
      image: "🤖",
    },
    {
      title: "Data Visualization Dashboard",
      stack: ["React", "D3.js", "Node.js", "PostgreSQL"],
      description: "Interactive analytics platform with real-time data processing.",
      image: "📊",
    },
    {
      title: "ML Model Playground",
      stack: ["Python", "TensorFlow", "FastAPI", "React"],
      description: "Web interface for training and testing machine learning models.",
      image: "🧠",
    },
    {
      title: "Design System",
      stack: ["React", "TypeScript", "Storybook", "Figma"],
      description: "Comprehensive component library with accessibility focus.",
      image: "🎨",
    },
  ]

  return (
    <section className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-pink-300 to-purple-300 bg-clip-text text-transparent">
          My Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative rounded-xl overflow-hidden backdrop-blur-md bg-white/5 border border-white/10 hover:border-pink-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-pink-500/30 hover:-translate-y-3 transform"
            >
              <div className="h-40 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center text-6xl group-hover:scale-125 transition-transform duration-500 relative overflow-hidden">
                {project.image}
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500/0 via-purple-500/20 to-pink-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-pink-300 group-hover:to-purple-300 group-hover:bg-clip-text transition-all duration-300">
                  {project.title}
                </h3>
                <p className="text-slate-300 text-sm mb-4 group-hover:text-slate-200 transition-colors duration-300">
                  {project.description}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.stack.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs font-semibold rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-cyan-300 border border-cyan-500/30 group-hover:border-cyan-500/60 group-hover:bg-gradient-to-r group-hover:from-blue-500/40 group-hover:to-purple-500/40 transition-all duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <button className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 transform hover:scale-105 active:scale-95">
                    View Live
                  </button>
                  <button className="flex-1 px-4 py-2 border border-white/20 text-white text-sm font-semibold rounded-lg hover:bg-white/10 hover:border-white/40 transition-all duration-300 transform hover:scale-105 active:scale-95">
                    Code
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
