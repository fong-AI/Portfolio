import { projects } from "@/data/projects"
import { personal } from "@/data/personal"

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6 max-w-6xl mx-auto">
      <div className="mb-10">
        <h2 className="text-2xl font-bold text-white">Projects</h2>
        <p className="text-zinc-500 mt-1 text-sm">Things I&apos;ve built and shipped</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((project) => (
          <div
            key={project.title}
            className="group flex flex-col p-6 rounded-xl border border-white/8 bg-zinc-900/40 hover:border-violet-500/30 hover:bg-zinc-900/70 transition-all duration-200"
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <h3 className="font-semibold text-white group-hover:text-violet-300 transition-colors leading-snug">
                {project.title}
              </h3>
              {project.featured && (
                <span className="text-xs px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-300 border border-violet-500/20 shrink-0">
                  Featured
                </span>
              )}
            </div>

            <p className="text-zinc-400 text-sm leading-relaxed flex-1 mb-4">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-1.5 mb-4">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded text-xs text-zinc-500 bg-zinc-800 border border-white/5"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex gap-3 mt-auto">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-violet-400 hover:text-violet-300 transition-colors flex items-center gap-1"
                >
                  Live Demo ↗
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors flex items-center gap-1"
                >
                  GitHub ↗
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* GitHub CTA */}
      <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 p-6 rounded-xl border border-white/8 bg-zinc-900/30">
        <div>
          <p className="text-zinc-300 font-medium">There&apos;s more where that came from</p>
          <p className="text-zinc-500 text-sm mt-0.5">Experiments, open-source contributions, and side projects on GitHub</p>
        </div>
        <a
          href={personal.github}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/15 text-zinc-300 text-sm font-medium hover:border-violet-500/50 hover:text-violet-300 transition-all whitespace-nowrap"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
          </svg>
          View all on GitHub ↗
        </a>
      </div>
    </section>
  )
}
