"use client"

import { useState } from "react"
import { personal } from "@/data/personal"
import { Copy, Check, ArrowUpRight, Mail, Phone, MapPin } from "lucide-react"
import GithubIcon from "@/components/icons/GithubIcon"
import { useLanguage } from "@/context/LanguageContext"
import { translations } from "@/data/translations"

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const { lang } = useLanguage()
  const t = translations[lang]

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="relative py-20 md:py-24">
      <div className="border border-[rgba(244,245,247,0.14)] bg-[#131519] p-8 md:p-12 shadow-2xl">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          
          {/* Copy info */}
          <div className="space-y-4 max-w-[620px]">
            <p className="label-mono text-[11px] text-[#AEB4BD] uppercase tracking-[0.14em]">
              {t.contact.kicker}
            </p>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-[-0.02em] text-[#F4F5F7] leading-tight">
              {t.contact.title}
            </h2>
            <p className="text-[15px] leading-relaxed text-[#C6CAD2]">
              {t.contact.description}
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 font-mono text-xs text-[#7E8695]">
              <span className="flex items-center gap-1.5 text-[#C6CAD2]">
                <Mail className="h-3.5 w-3.5 text-[#7E8695]" />
                {personal.email}
              </span>
              <span className="flex items-center gap-1.5 text-[#C6CAD2]">
                <Phone className="h-3.5 w-3.5 text-[#7E8695]" />
                {personal.phone}
              </span>
              <span className="flex items-center gap-1.5 text-[#7E8695]">
                <MapPin className="h-3.5 w-3.5 text-[#7E8695]" />
                {personal.location}
              </span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <a
              href={`mailto:${personal.email}`}
              className="inline-flex items-center gap-2 bg-[#F4F5F7] px-6 py-3.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0B0C0E] no-underline transition-transform duration-200 hover:-translate-y-0.5"
            >
              <Mail className="h-4 w-4" />
              <span>{t.contact.emailMe}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="cursor-pointer border border-[#AEB4BD] px-5 py-3.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#F4F5F7] no-underline transition-colors hover:border-[#E9EBEF] hover:bg-white/5"
            >
              {copied ? (
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <Check className="h-3.5 w-3.5" /> {t.contact.copied}
                </span>
              ) : (
                <span className="flex items-center gap-1.5">
                  <Copy className="h-3.5 w-3.5 text-[#7E8695]" /> {t.contact.copyEmail}
                </span>
              )}
            </button>

            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="label-mono flex items-center gap-1.5 border border-[rgba(244,245,247,0.1)] px-4 py-3.5 text-[11px] text-[#7E8695] no-underline hover:border-[#AEB4BD] hover:text-[#F4F5F7]"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>

        </div>
      </div>
    </section>
  )
}
