"use client"

import { Award, GraduationCap, CheckCircle } from "lucide-react"
import { useLanguage } from "@/context/LanguageContext"
import { translations } from "@/data/translations"

export default function EducationAndAwards() {
  const { lang } = useLanguage()
  const t = translations[lang]

  return (
    <section id="education" className="relative scroll-mt-20 border-b border-[rgba(244,245,247,0.08)] py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        
        {/* Section Header */}
        <div className="mb-12 max-w-[720px]">
          <p className="label-mono mb-2 text-[#7E8695] uppercase tracking-[0.14em]">
            {t.education.kicker}
          </p>
          <h2 className="text-[clamp(1.8rem,1.4rem+1.6vw,2.6rem)] font-semibold tracking-[-0.02em] text-[#F4F5F7]">
            {t.education.title}
          </h2>
          <p className="mt-3 text-[15px] text-[#AEB4BD] leading-relaxed">
            {t.education.subtitle}
          </p>
        </div>

        {/* 3-Card Grid */}
        <div className="grid gap-6 md:grid-cols-3">
          
          {/* Card 1: 1st Place Award */}
          <div className="group relative flex flex-col justify-between border border-[rgba(244,245,247,0.1)] bg-[#131519] p-7 md:p-8 transition-all duration-300 hover:border-[rgba(244,245,247,0.25)] hover:bg-[#16181D]">
            <div>
              <div className="flex items-center justify-between border-b border-[rgba(244,245,247,0.08)] pb-4">
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-amber-400" />
                  <span className="label-mono text-[10px] text-amber-400">
                    {t.education.awardTag}
                  </span>
                </div>
                <span className="font-mono text-xs text-amber-400 font-semibold">1st Prize</span>
              </div>

              <h3 className="mt-5 text-lg font-semibold tracking-tight text-[#F4F5F7]">
                {t.education.awardTitle}
              </h3>
              <p className="label-mono mt-1 text-xs text-[#7E8695]">
                {t.education.awardIssuer}
              </p>
              <p className="mt-4 text-[14px] leading-relaxed text-[#C6CAD2]">
                {t.education.awardDesc}
              </p>
            </div>

            <div className="mt-6 border-t border-[rgba(244,245,247,0.06)] pt-3 text-[11px] text-[#7E8695]">
              CLS Legal AI Chatbot
            </div>

            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[#6E747D] via-[#E9EBEF] to-[#6E747D] transition-transform duration-500 ease-out group-hover:scale-x-100"
            />
          </div>

          {/* Card 2: Degree */}
          <div className="group relative flex flex-col justify-between border border-[rgba(244,245,247,0.1)] bg-[#131519] p-7 md:p-8 transition-all duration-300 hover:border-[rgba(244,245,247,0.25)] hover:bg-[#16181D]">
            <div>
              <div className="flex items-center justify-between border-b border-[rgba(244,245,247,0.08)] pb-4">
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-[#AEB4BD]" />
                  <span className="label-mono text-[10px] text-[#AEB4BD]">
                    {t.education.degreeTag}
                  </span>
                </div>
                <span className="font-mono text-xs text-[#AEB4BD]">GPA 3.4 / 4.0</span>
              </div>

              <h3 className="mt-5 text-lg font-semibold tracking-tight text-[#F4F5F7]">
                {t.education.degreeTitle}
              </h3>
              <p className="label-mono mt-1 text-xs text-[#7E8695]">
                {t.education.degreeSchool}
              </p>
              <p className="mt-4 text-[14px] leading-relaxed text-[#C6CAD2]">
                {t.education.degreeDesc}
              </p>
            </div>

            <div className="mt-6 border-t border-[rgba(244,245,247,0.06)] pt-3 text-[11px] text-emerald-400">
              Graduated with High Distinction
            </div>

            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[#6E747D] via-[#E9EBEF] to-[#6E747D] transition-transform duration-500 ease-out group-hover:scale-x-100"
            />
          </div>

          {/* Card 3: Certifications */}
          <div className="group relative flex flex-col justify-between border border-[rgba(244,245,247,0.1)] bg-[#131519] p-7 md:p-8 transition-all duration-300 hover:border-[rgba(244,245,247,0.25)] hover:bg-[#16181D]">
            <div>
              <div className="flex items-center justify-between border-b border-[rgba(244,245,247,0.08)] pb-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-[#7E8695]" />
                  <span className="label-mono text-[10px] text-[#7E8695]">
                    {t.education.certTag}
                  </span>
                </div>
                <span className="font-mono text-xs text-emerald-400">Verified</span>
              </div>

              <h3 className="mt-5 text-lg font-semibold tracking-tight text-[#F4F5F7]">
                {t.education.certTitle}
              </h3>
              <ul className="mt-4 space-y-2 text-xs font-mono text-[#C6CAD2]">
                {t.education.certs.map((c, cIdx) => (
                  <li key={cIdx} className="flex items-center gap-2">
                    <span className="text-[#7E8695]">◆</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-[rgba(244,245,247,0.06)] pt-3 text-[11px] text-[#7E8695]">
              Generative AI &amp; Deep Learning
            </div>

            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[#6E747D] via-[#E9EBEF] to-[#6E747D] transition-transform duration-500 ease-out group-hover:scale-x-100"
            />
          </div>

        </div>

      </div>
    </section>
  )
}
