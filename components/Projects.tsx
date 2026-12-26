"use client"

import { ArrowUpRight, CheckCircle2 } from "lucide-react"
import { useLanguage } from "@/context/LanguageContext"
import { translations } from "@/data/translations"
import GithubIcon from "@/components/icons/GithubIcon"

export default function Projects() {
  const { lang } = useLanguage()
  const t = translations[lang]

  return (
    <section id="projects" className="relative scroll-mt-20 border-b border-[rgba(244,245,247,0.08)] py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        
        {/* Section Header */}
        <div className="mb-12 max-w-[720px]">
          <p className="label-mono mb-2 text-[#7E8695] uppercase tracking-[0.14em]">
            {t.projects.kicker}
          </p>
          <h2 className="text-[clamp(1.8rem,1.4rem+1.6vw,2.6rem)] font-semibold tracking-[-0.02em] text-[#F4F5F7]">
            {t.projects.title}
          </h2>
          <p className="mt-3 text-[15px] text-[#AEB4BD] leading-relaxed">
            {t.projects.subtitle}
          </p>
        </div>

        {/* 4-Card Grid (2x2) */}
        <div className="grid gap-6 md:grid-cols-2">
          {t.projects.items.map((project, index) => {
            const numStr = String(index + 1).padStart(2, "0")

            return (
              <div
                key={project.id}
                className="group relative flex flex-col justify-between border border-[rgba(244,245,247,0.1)] bg-[#131519] p-7 md:p-9 transition-all duration-300 hover:border-[rgba(244,245,247,0.25)] hover:bg-[#16181D]"
              >
                <div>
                  {/* Top metadata */}
                  <div className="flex items-center justify-between gap-2 border-b border-[rgba(244,245,247,0.08)] pb-4">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs text-[#7E8695]">{numStr}</span>
                      <span className="label-mono text-[10px] text-emerald-400 bg-emerald-950/40 border border-emerald-800/50 px-2 py-0.5">
                        {project.badge}
                      </span>
                    </div>
                    <span className="label-mono text-[11px] text-[#7E8695]">
                      {project.company}
                    </span>
                  </div>

                  {/* Title & Role */}
                  <div className="mt-5">
                    <h3 className="text-xl font-semibold tracking-tight text-[#F4F5F7] group-hover:text-white transition-colors">
                      {project.title}
                    </h3>
                    <p className="label-mono mt-1 text-xs text-[#AEB4BD]">
                      {project.role}
                    </p>
                  </div>

                  {/* Problem & Solution description */}
                  <p className="mt-4 text-[14px] leading-relaxed text-[#C6CAD2]">
                    {project.description}
                  </p>

                  {/* Key Highlights */}
                  <div className="mt-6 space-y-2 border-t border-[rgba(244,245,247,0.06)] pt-4">
                    {project.highlights.map((h, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2.5 text-xs text-[#AEB4BD]">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#7E8695] mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer: Tech stack & Link */}
                <div className="mt-8 border-t border-[rgba(244,245,247,0.08)] pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    {/* Tech badges */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((skill) => (
                        <span
                          key={skill}
                          className="border border-[rgba(244,245,247,0.08)] bg-[#0B0C0E] px-2 py-0.5 font-mono text-[10.5px] text-[#AEB4BD]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    {/* GitHub Link */}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="label-mono inline-flex items-center gap-1 text-xs text-[#AEB4BD] no-underline hover:text-[#F4F5F7] transition-colors"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      <span>{t.projects.viewGithub}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                {/* Sliding top chrome border on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[#6E747D] via-[#E9EBEF] to-[#6E747D] transition-transform duration-500 ease-out group-hover:scale-x-100"
                />
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
