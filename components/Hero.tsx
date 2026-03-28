import Image from "next/image"
import { personal } from "@/data/personal"

export default function Hero() {
  return (
    <section id="about" className="pt-36 pb-24 px-6 max-w-6xl mx-auto">
      <div className="flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-12">

        {/* Text content */}
        <div className="flex flex-col gap-6 max-w-xl">
          {personal.available && (
            <div className="inline-flex items-center gap-2 text-sm text-emerald-400 font-mono w-fit">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Available for work
            </div>
          )}

          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight">
            {personal.name}
          </h1>

          <h2 className="text-xl md:text-2xl font-medium bg-gradient-to-r from-violet-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
            {personal.title}
          </h2>

          <p className="text-zinc-400 text-lg leading-relaxed">
            {personal.bio}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black rounded-lg font-semibold text-sm hover:bg-zinc-100 transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
              GitHub
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="inline-flex items-center gap-2 px-6 py-3 bg-violet-600 text-white rounded-lg font-semibold text-sm hover:bg-violet-500 transition-colors"
            >
              Contact Me
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 border border-white/15 text-zinc-300 rounded-lg font-semibold text-sm hover:border-white/30 hover:text-white transition-all"
            >
              View Projects
            </a>
          </div>
        </div>

        {/* Avatar */}
        <div className="flex justify-center md:justify-end shrink-0">
          <div className="relative">
            {/* Glow ring */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-500 via-pink-500 to-cyan-500 blur-md opacity-40 scale-105" />
            <div className="relative w-52 h-52 md:w-64 md:h-64 rounded-full overflow-hidden border-2 border-white/10">
              <Image
                src="/avatar.jpg"
                alt="Pham Gia Phong"
                fill
                className="object-cover object-top"
                priority
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
