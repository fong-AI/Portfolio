"use client"

import { useState } from "react"
import { Menu, X, Globe } from "lucide-react"
import { useLanguage } from "@/context/LanguageContext"
import { translations } from "@/data/translations"

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { lang, toggleLang } = useLanguage()
  const t = translations[lang]

  const navItems = [
    { href: "#about", label: t.nav.about },
    { href: "#projects", label: t.nav.projects },
    { href: "#skills", label: t.nav.skills },
    { href: "#experience", label: t.nav.experience },
    { href: "#education", label: t.nav.education },
    { href: "#contact", label: t.nav.contact },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-[rgba(244,245,247,0.08)] bg-[#0B0C0E]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-3.5 md:px-10">
        {/* Brand */}
        <a href="#" className="group flex shrink-0 items-baseline gap-3 no-underline">
          <span className="whitespace-nowrap text-[16px] font-semibold tracking-[-0.02em] text-[#F4F5F7]">
            phamgiaphong<span className="chrome-text">.ai</span>
          </span>
          <span className="hidden text-[11px] text-[#7E8695] transition-colors group-hover:text-[#C6CAD2] lg:inline">
            ai engineer @ vindynamics
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-7">
          <nav aria-label="Primary">
            <ul className="flex items-baseline gap-6 whitespace-nowrap">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="relative text-[13.5px] font-medium tracking-[0.005em] text-[#C6CAD2] transition-colors duration-200 hover:text-[#F4F5F7] after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-gradient-to-r after:from-[#6E747D] after:via-[#E9EBEF] after:to-[#6E747D] after:transition-all after:duration-300 hover:after:w-full"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Bilingual Language Switcher Button */}
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Toggle language"
            className="flex items-center gap-1.5 border border-[rgba(244,245,247,0.18)] bg-[#131519] px-2.5 py-1 text-xs font-mono transition-all hover:border-[#AEB4BD] hover:bg-[#1A1D23]"
          >
            <Globe className="h-3 w-3 text-[#7E8695]" />
            <span className={lang === "vi" ? "font-bold text-[#F4F5F7]" : "text-[#7E8695]"}>
              VI
            </span>
            <span className="text-[rgba(244,245,247,0.2)]">/</span>
            <span className={lang === "en" ? "font-bold text-[#F4F5F7]" : "text-[#7E8695]"}>
              EN
            </span>
          </button>
        </div>

        {/* Mobile menu and lang toggle */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Toggle language"
            className="flex items-center gap-1 border border-[rgba(244,245,247,0.18)] bg-[#131519] px-2.5 py-1 text-xs font-mono text-[#F4F5F7]"
          >
            <span>{lang.toUpperCase()}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 text-[#7E8695] hover:text-[#F4F5F7]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {mobileMenuOpen && (
        <div className="border-b border-[rgba(244,245,247,0.08)] bg-[#0B0C0E] px-6 py-5 md:hidden">
          <ul className="flex flex-col gap-3">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm font-medium text-[#C6CAD2] hover:text-[#F4F5F7]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
