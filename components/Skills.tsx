"use client"

import { useLanguage } from "@/context/LanguageContext"
import { translations } from "@/data/translations"

export default function Skills() {
  const { lang } = useLanguage()
  const t = translations[lang]

  return (
    <section id="skills" className="relative scroll-mt-20 border-b border-[rgba(244,245,247,0.08)] py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        
        {/* Section Header */}
        <div className="mb-12 max-w-[720px]">
          <p className="label-mono mb-2 text-[#7E8695] uppercase tracking-[0.14em]">
            {t.skills.kicker}
          </p>
          <h2 className="text-[clamp(1.8rem,1.4rem+1.6vw,2.6rem)] font-semibold tracking-[-0.02em] text-[#F4F5F7]">
            {t.skills.title}
          </h2>
          <p className="mt-3 text-[15px] text-[#AEB4BD] leading-relaxed">
            {t.skills.subtitle}
          </p>
        </div>

        {/* 4 Skill Categories Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {t.skills.groups.map((group, idx) => {
            const numStr = String(idx + 1).padStart(2, "0")

            return (
              <div
                key={group.title}
                className="group relative flex flex-col justify-between border border-[rgba(244,245,247,0.1)] bg-[#131519] p-6 transition-all duration-300 hover:border-[rgba(244,245,247,0.22)] hover:bg-[#16181D]"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[rgba(244,245,247,0.08)] pb-3">
                    <span className="font-mono text-xs text-[#7E8695]">{numStr}</span>
                    <span className="label-mono text-[10px] text-[#AEB4BD]">
                      {group.badge}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-semibold tracking-tight text-[#F4F5F7]">
                    {group.title}
                  </h3>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="border border-[rgba(244,245,247,0.08)] bg-[#0B0C0E] px-2 py-1 font-mono text-[11px] text-[#C6CAD2] transition-colors hover:border-[rgba(244,245,247,0.2)] hover:text-[#F4F5F7]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Sliding top chrome border */}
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
