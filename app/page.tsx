import Hero from "@/components/sections/hero"
import Journey from "@/components/sections/journey"
import Projects from "@/components/sections/projects"
import TechStack from "@/components/sections/tech-stack"
import AICorner from "@/components/sections/ai-corner"
import Contact from "@/components/sections/contact"
import FloatingBubbles from "@/components/floating-bubbles"

export default function Home() {
  return (
    <main className="relative min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 overflow-hidden">
      <FloatingBubbles />
      <Hero />
      <Journey />
      <Projects />
      <TechStack />
      <AICorner />
      <Contact />
    </main>
  )
}
