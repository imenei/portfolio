"use client"

import { useEffect, useState } from "react"

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-500/10 via-transparent to-purple-500/10 pointer-events-none" />

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <div
          className="absolute inset-0 -z-10 blur-3xl transition-transform duration-300"
          style={{
            transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-20 rounded-full" />
        </div>

        <div
          className={`mx-auto mb-8 w-32 h-32 rounded-full bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 p-1 transition-all duration-1000 ${
            isLoaded ? "scale-100 opacity-100" : "scale-0 opacity-0"
          }`}
          style={{
            transform: isLoaded ? `scale(1) rotateY(${mousePosition.x * 0.01}deg)` : "scale(0)",
          }}
        >
          <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-4xl font-bold bg-gradient-to-br from-slate-800 to-slate-900 animate-pulse">
            I
          </div>
        </div>

        <h1
          className={`text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 bg-clip-text text-transparent transition-all duration-1000 ${
            isLoaded ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          Building the future,
          <br />
          one intelligent interface at a time.
        </h1>

        <p
          className={`text-lg md:text-xl text-slate-300 mb-8 max-w-2xl mx-auto transition-all duration-1000 delay-200 ${
            isLoaded ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          AI Engineer • Full-Stack Developer • Creative Technologist
        </p>

        <button
          className={`px-8 py-4 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-110 active:scale-95 ${
            isLoaded ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
          style={{ transitionDelay: "400ms" }}
        >
          Explore my work ⚡
        </button>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-purple-400 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-purple-400 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  )
}
