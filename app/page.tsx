import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Experience } from "@/components/experience"
import { Projects } from "@/components/projects"
import { Footer } from "@/components/footer"
import { CircuitBackground } from "@/components/circuit-background"
import { TechGlow } from "@/components/tech-glow"

export default function Home() {
  return (
    <main className="relative min-h-screen">
      {/* Circuit pattern background */}
      <CircuitBackground />
      
      {/* Interactive glow effect */}
      <TechGlow />
      
      <Header />
      <Hero />
      <Experience />
      <Projects />
      <Footer />
    </main>
  )
}
