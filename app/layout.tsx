import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Pham Gia Phong — AI Engineer (LLM, Multi-Agent & RAG)",
  description:
    "AI Engineer specializing in Large Language Models, Multi-Agent Systems (Google ADK), Enterprise RAG (300+ collections), and MCP surfaces, with domain expertise in embodied robotics.",
  keywords: [
    "Pham Gia Phong",
    "AI Engineer",
    "LLM Engineer",
    "Multi-Agent Systems",
    "Google ADK",
    "Enterprise RAG",
    "Model Context Protocol",
    "A2A Protocol",
    "VinDynamics",
    "Humanoid Robotics",
  ],
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://phamgiaphong.ai/#phong",
      name: "Pham Gia Phong",
      jobTitle: "AI Engineer (LLM & Agentic Systems)",
      worksFor: {
        "@type": "Organization",
        name: "VinDynamics",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Thuy Loi University",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Thanh Xuan",
        addressRegion: "Hanoi",
        addressCountry: "VN",
      },
      knowsAbout: [
        "Large Language Models (LLMs)",
        "Multi-Agent Architectures",
        "Google ADK",
        "Model Context Protocol (MCP)",
        "Agent-to-Agent (A2A) Protocol",
        "Retrieval-Augmented Generation (RAG)",
        "Qdrant & LlamaIndex",
        "FastAPI & Docker",
        "Edge VLMs & Embodied Robotics",
      ],
      email: "phongpg2003@gmail.com",
    },
    {
      "@type": "WebSite",
      "@id": "https://phamgiaphong.ai/#site",
      url: "https://phamgiaphong.ai",
      name: "phamgiaphong.ai",
      description: "AI Engineering portfolio of Pham Gia Phong — LLMs, Agentic Systems & RAG.",
    },
  ],
}

import { LanguageProvider } from "@/context/LanguageContext"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-[#0B0C0E] text-[#C6CAD2] antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  )
}

