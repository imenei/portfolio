"use client"

import { useEffect, useState } from "react"

export default function Journey() {
  const [visibleItems, setVisibleItems] = useState<boolean[]>([])

  const milestones = [
    {
      year: "2020",
      title: "Started Coding",
      description: "Discovered the power of web development and fell in love with creating digital experiences.",
    },
    {
      year: "2021",
      title: "AI Exploration",
      description: "Ventured into machine learning and AI, blending creativity with intelligent algorithms.",
    },
    {
      year: "2023",
      title: "Full-Stack Mastery",
      description: "Became proficient in modern web technologies and cloud infrastructure.",
    },
    {
      year: "2024",
      title: "Agency Vision",
      description: "Launched my vision to create intelligent, beautiful digital solutions for the future.",
    },
  ]

  useEffect(() => {
    setVisibleItems(new Array(milestones.length).fill(false))
    const timer = setTimeout(() => {
      setVisibleItems(new Array(milestones.length).fill(true))
    }, 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent">
          My Journey
        </h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-cyan-500 via-purple-500 to-pink-500 opacity-30" />

          <div className="grid md:grid-cols-2 gap-8">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                className={`group relative p-6 rounded-xl backdrop-blur-md bg-white/5 border border-white/10 hover:border-purple-500/50 transition-all duration-500 hover:shadow-lg hover:shadow-purple-500/20 transform ${
                  visibleItems[index] ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="absolute -left-12 top-6 w-6 h-6 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 border-4 border-slate-900 group-hover:scale-125 transition-transform duration-300" />

                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-purple-500/10 group-hover:via-purple-500/5 group-hover:to-pink-500/10 rounded-xl transition-all duration-300" />

                <div className="relative z-10">
                  <div className="text-sm font-semibold text-cyan-400 mb-2 group-hover:text-cyan-300 transition-colors">
                    {milestone.year}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-300 group-hover:to-purple-300 group-hover:bg-clip-text transition-all duration-300">
                    {milestone.title}
                  </h3>
                  <p className="text-slate-300 group-hover:text-slate-200 transition-colors duration-300">
                    {milestone.description}
                  </p>
                </div>

                {/* Neon accent */}
                <div className="absolute top-0 right-0 w-1 h-12 bg-gradient-to-b from-purple-500 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 p-8 rounded-xl backdrop-blur-md bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 border border-white/10 hover:border-purple-500/30 transition-all duration-300 transform hover:scale-105">
          <p className="text-center text-lg md:text-xl text-slate-200 italic">
            "I believe in blending technology with creativity — crafting solutions that feel both human and
            intelligent."
          </p>
        </div>
      </div>
    </section>
  )
}
