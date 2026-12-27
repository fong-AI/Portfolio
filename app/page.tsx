import { ExternalLink, X } from "lucide-react"
import Navbar from "@/components/Navbar"
import Hero from "@/components/Hero"
import Projects from "@/components/Projects"
import Skills from "@/components/Skills"
import Experience from "@/components/Experience"
import EducationAndAwards from "@/components/EducationAndAwards"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#0B0C0E] text-[#C6CAD2] selection:bg-[#E9EBEF]/15 selection:text-[#F4F5F7]">
      {/* Background radial gradient & 96px instrument grid */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div aria-hidden="true" className="absolute inset-0 bg-instrument-grid mask-vignette" />
      </div>

      <div className="relative z-10">
        <Navbar />

        <main id="main">
          {/* Hero Section */}
          <Hero />

          {/* Main content with vertical silver trace rail down the left on desktop */}
          <div className="relative mx-auto max-w-[1440px] px-6 md:px-10">
            {/* Left vertical silver trace rail */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute left-6 md:left-10 top-0 bottom-0 hidden h-full w-4 md:block"
              fill="none"
            >
              <defs>
                <linearGradient id="trace-chrome" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6E747D" />
                  <stop offset="50%" stopColor="#E9EBEF" />
                  <stop offset="100%" stopColor="#6E747D" />
                </linearGradient>
              </defs>
              <line
                x1="2"
                y1="0"
                x2="2"
                y2="100%"
                stroke="url(#trace-chrome)"
                strokeWidth="1.5"
              />
            </svg>

            {/* Inner column with offset for the trace line */}
            <div className="md:pl-14">
              {/* Featured Projects */}
              <Projects />

              {/* Core Skill Stack */}
              <Skills />

              {/* Work Experience */}
              <Experience />

              {/* Education & National Awards */}
              <EducationAndAwards />

              {/* Direct Line Contact */}
              <Contact />
            </div>
          </div>
        </main>

        {/* Minimalist Footer */}
        <Footer />
      </div>
      <button
        type="button"
        id="pgp-chat-link"
        popoverTarget="pgp-chat"
        aria-label="ChatPGP"
        title="ChatPGP"
      >
        <svg width="25" height="25" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M12 2C5.8 2 1.5 6 1.5 11.4c0 2.9 1.3 5.2 3.5 7l-.8 3.2c-.13.54.35.87.86.65l4.4-1.92c.8.16 1.65.25 2.54.25 6.1 0 10.5-3.93 10.5-9.18S18.1 2 12 2ZM8 10a1.28 1.28 0 1 0 0 2.56A1.28 1.28 0 1 0 8 10Zm4 0a1.28 1.28 0 1 0 0 2.56A1.28 1.28 0 1 0 12 10Zm4 0a1.28 1.28 0 1 0 0 2.56A1.28 1.28 0 1 0 16 10Z"/></svg>
        <span>Chat</span>
      </button>
      <section id="pgp-chat" popover="auto" role="dialog" aria-label="ChatPGP">
        <div className="flex items-center justify-end gap-1 px-2 text-white">
          <a href="https://45.79.214.98/chat/" target="_blank" rel="noopener noreferrer"
            aria-label="Open ChatPGP in a new tab" title="Open ChatPGP in a new tab">
            <ExternalLink size={17} />
          </a>
          <button type="button" popoverTarget="pgp-chat" popoverTargetAction="hide"
            aria-label="Close ChatPGP" title="Close ChatPGP">
            <X size={20} />
          </button>
        </div>
        <iframe title="ChatPGP" src="https://45.79.214.98/chat/" loading="lazy" />
      </section>
    </div>
  )
}
