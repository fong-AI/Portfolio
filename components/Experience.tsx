"use client"

import { ArrowUpRight } from "lucide-react"
import { useLanguage } from "@/context/LanguageContext"
import { translations } from "@/data/translations"

export default function Experience() {
  const { lang } = useLanguage()
  const t = translations[lang]

  return (
    <section id="experience" className="relative scroll-mt-20 border-b border-[rgba(244,245,247,0.08)] py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        
        {/* Section Header */}
        <div className="mb-12 max-w-[720px]">
          <p className="label-mono mb-2 text-[#7E8695] uppercase tracking-[0.14em]">
            {t.experience.kicker}
          </p>
          <h2 className="text-[clamp(1.8rem,1.4rem+1.6vw,2.6rem)] font-semibold tracking-[-0.02em] text-[#F4F5F7]">
            {t.experience.title}
          </h2>
          <p className="mt-3 text-[15px] text-[#AEB4BD] leading-relaxed">
            {t.experience.subtitle}
          </p>
        </div>

        {/* Timeline List */}
        <div className="divide-y divide-[rgba(244,245,247,0.08)] border-y border-[rgba(244,245,247,0.08)]">
          {t.experience.items.map((exp, index) => {
            const numStr = String(index + 1).padStart(2, "0")

            return (
              <div key={index} className="grid gap-6 py-8 md:grid-cols-12 md:gap-10">
                {/* Meta column */}
                <div className="md:col-span-4 space-y-2">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-[#7E8695]">{numStr}</span>
                    <span className="font-mono text-xs text-[#AEB4BD] tabular-nums">
                      {exp.period}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold tracking-tight text-[#F4F5F7]">
                    {exp.role}
                  </h3>

                  <div className="flex items-center gap-2 text-sm text-[#7E8695]">
                    <span className="text-[#C6CAD2] font-medium">{exp.company}</span>
                    {exp.isCurrent && (
                      <span className="label-mono border border-emerald-800/50 bg-emerald-950/40 px-2 py-0.5 text-[10px] text-emerald-400">
                        {t.experience.current}
                      </span>
                    )}
                  </div>
                </div>

                {/* Accomplishments column */}
                <div className="md:col-span-8">
                  <ul className="space-y-3 text-[14px] leading-relaxed text-[#C6CAD2]">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-3">
                        <span className="font-mono text-[10px] text-[#7E8695] mt-1 shrink-0">
                          —
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
