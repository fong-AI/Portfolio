"use client"

import Image from "next/image"
import { ArrowRight, Mail, ExternalLink, MapPin } from "lucide-react"
import PageMascot from "@/components/PageMascot"
import { useLanguage } from "@/context/LanguageContext"
import { translations } from "@/data/translations"
import GithubIcon from "@/components/icons/GithubIcon"

export default function Hero() {
  const { lang } = useLanguage()
  const t = translations[lang]

  return (
    <section id="about" className="relative overflow-hidden border-b border-[rgba(244,245,247,0.08)]">
      <div className="mx-auto max-w-[1440px] px-6 pt-12 pb-16 md:px-10 md:pt-16 md:pb-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          
          {/* Left Column: Headline & Intro */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div>
              {/* Status Badge */}
              <div className="mb-5 inline-flex items-center gap-2 border border-[rgba(244,245,247,0.12)] bg-[#131519] px-3.5 py-1.5 text-xs font-mono text-[#AEB4BD]">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>{t.hero.status}</span>
              </div>

              {/* Editorial Headline */}
              <h1 className="text-[clamp(2.3rem,1.8rem+2.8vw,4rem)] font-semibold tracking-[-0.025em] text-[#F4F5F7] leading-[1.12]">
                {lang === "vi" ? (
                  <>
                    Phát triển các hệ thống <br />
                    <span className="chrome-text">Multi-Agent</span> &amp; <br />
                    Production LLMs.
                  </>
                ) : (
                  <>
                    Building Autonomous <br />
                    <span className="chrome-text">Multi-Agent</span> &amp; <br />
                    Production LLMs.
                  </>
                )}
              </h1>

              {/* Lede Bio */}
              <p className="mt-6 max-w-[54ch] text-[15px] md:text-[16px] leading-relaxed text-[#C6CAD2]">
                {t.hero.description}
              </p>

              {/* Quick Metrics */}
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-[#7E8695]">
                <div className="flex items-center gap-1.5 text-[#AEB4BD]">
                  <span className="text-[#F4F5F7] font-semibold">04</span>
                  <span>Flagship Systems</span>
                </div>
                <div className="flex items-center gap-1.5 text-[#AEB4BD]">
                  <span className="text-[#F4F5F7] font-semibold">300+</span>
                  <span>Vector Collections</span>
                </div>
                <div className="flex items-center gap-1.5 text-amber-400">
                  <span className="font-semibold">1st Place</span>
                  <span>AI Guru 2026</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 bg-[#F4F5F7] px-6 py-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0B0C0E] no-underline transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <span>{t.hero.viewProjects}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 border border-[#7E8695] px-6 py-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#F4F5F7] no-underline transition-colors hover:border-[#E9EBEF] hover:bg-white/5"
                >
                  <Mail className="h-4 w-4 text-[#AEB4BD]" />
                  <span>{t.hero.contactMe}</span>
                </a>

                <a
                  href="https://github.com/fong-AI"
                  target="_blank"
                  rel="noreferrer"
                  className="label-mono inline-flex items-center gap-1.5 border border-[rgba(244,245,247,0.12)] px-4 py-3 text-[11px] text-[#7E8695] no-underline transition-colors hover:border-[#AEB4BD] hover:text-[#F4F5F7]"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Unified Profile Card with Chibi Phong Companion */}
          <div className="lg:col-span-5">
            <div className="relative border border-[rgba(244,245,247,0.16)] bg-[#131519] p-5 shadow-2xl">
              
              {/* Interactive Mascot Perch */}
              <div className="mb-4 flex items-center justify-between border-b border-[rgba(244,245,247,0.08)] pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="label-mono text-[10px] tracking-wide text-[#AEB4BD]">
                    {t.hero.companionBadge}
                  </span>
                </div>
                
                {/* Mascot Button */}
                <div className="shrink-0">
                  <PageMascot size={86} />
                </div>
              </div>

              {/* Photo Frame */}
              <div className="relative h-56 w-full overflow-hidden border border-[rgba(244,245,247,0.1)]">
                <Image
                  src="/avatar-card.jpg"
                  alt="Pham Gia Phong"
                  fill
                  className="object-cover object-center"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C0E]/90 via-[#0B0C0E]/15 to-transparent" />
                
                <div className="absolute bottom-3 left-4 right-4 flex items-baseline justify-between">
                  <div>
                    <span className="block font-sans text-base font-semibold text-[#F4F5F7]">
                      Pham Gia Phong
                    </span>
                    <span className="label-mono text-[10px] text-[#AEB4BD]">
                      AI Engineer @ VinDynamics
                    </span>
                  </div>
                  <span className="label-mono flex items-center gap-1 text-[10px] text-[#7E8695]">
                    <MapPin className="h-3 w-3" /> Hanoi, VN
                  </span>
                </div>
              </div>

              {/* Quick Info Strip */}
              <div className="mt-4 space-y-2 border-t border-[rgba(244,245,247,0.08)] pt-3 text-xs">
                <div className="flex flex-wrap gap-1.5">
                  <span className="border border-[rgba(244,245,247,0.08)] bg-[#0B0C0E] px-2 py-0.5 font-mono text-[10.5px] text-[#C6CAD2]">
                    Google ADK
                  </span>
                  <span className="border border-[rgba(244,245,247,0.08)] bg-[#0B0C0E] px-2 py-0.5 font-mono text-[10.5px] text-[#C6CAD2]">
                    LangGraph
                  </span>
                  <span className="border border-[rgba(244,245,247,0.08)] bg-[#0B0C0E] px-2 py-0.5 font-mono text-[10.5px] text-[#C6CAD2]">
                    Qdrant RAG
                  </span>
                  <span className="border border-[rgba(244,245,247,0.08)] bg-[#0B0C0E] px-2 py-0.5 font-mono text-[10.5px] text-[#C6CAD2]">
                    Claude MCP
                  </span>
                  <span className="border border-[rgba(244,245,247,0.08)] bg-[#0B0C0E] px-2 py-0.5 font-mono text-[10.5px] text-[#C6CAD2]">
                    Dyno Robot
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
