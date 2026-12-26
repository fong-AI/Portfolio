"use client"

import { useLanguage } from "@/context/LanguageContext"
import { translations } from "@/data/translations"

export default function Footer() {
  const { lang } = useLanguage()
  const t = translations[lang]

  return (
    <footer className="mt-16 border-t border-[rgba(244,245,247,0.08)] bg-[#0B0C0E]">
      <div className="mx-auto max-w-[1440px] px-6 py-10 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <span className="font-semibold tracking-tight text-[#F4F5F7]">
              phamgiaphong<span className="chrome-text">.ai</span>
            </span>
            <p className="mt-1 text-xs text-[#7E8695]">
              {t.footer.tagline}
            </p>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-mono text-[#7E8695]">
            <li>
              <a className="no-underline hover:text-[#F4F5F7] transition-colors" href="#about">
                {t.nav.about}
              </a>
            </li>
            <li>
              <a className="no-underline hover:text-[#F4F5F7] transition-colors" href="#projects">
                {t.nav.projects}
              </a>
            </li>
            <li>
              <a className="no-underline hover:text-[#F4F5F7] transition-colors" href="#skills">
                {t.nav.skills}
              </a>
            </li>
            <li>
              <a className="no-underline hover:text-[#F4F5F7] transition-colors" href="#experience">
                {t.nav.experience}
              </a>
            </li>
            <li>
              <a className="no-underline hover:text-[#F4F5F7] transition-colors" href="#contact">
                {t.nav.contact}
              </a>
            </li>
            <li>
              <a
                className="no-underline hover:text-[#F4F5F7] transition-colors"
                href="https://github.com/fong-AI"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </li>
          </ul>
        </div>

        <div className="mt-8 border-t border-[rgba(244,245,247,0.06)] pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-[11px] text-[#7E8695] font-mono">
          <p>{t.footer.copyright}</p>
          <a
            href="/llms.txt"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#AEB4BD] transition-colors"
          >
            /llms.txt (Agent Surface)
          </a>
        </div>
      </div>
    </footer>
  )
}
