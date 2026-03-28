import Navbar from "@/components/Navbar"
import Hero from "@/components/Hero"
import Experience from "@/components/Experience"
import Skills from "@/components/Skills"
import Projects from "@/components/Projects"
import Contact from "@/components/Contact"

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950">
      <Navbar />
      <main>
        <Hero />
        <div className="border-t border-white/5">
          <Experience />
        </div>
        <div className="border-t border-white/5">
          <Skills />
        </div>
        <div className="border-t border-white/5">
          <Projects />
        </div>
        <div className="border-t border-white/5">
          <Contact />
        </div>
      </main>
      <footer className="border-t border-white/5 py-8 px-6" />
    </div>
  )
}
