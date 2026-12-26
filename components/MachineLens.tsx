"use client"

import { useState } from "react"
import { Copy, Check, Terminal, FileCode, Cpu } from "lucide-react"

const jsonLdPayload = `<!-- served in the document on every route.
     formatted here for reading — the wire version is minified. -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://phamgiaphong.ai/#phong",
      "name": "Pham Gia Phong",
      "jobTitle": "AI Engineer",
      "worksFor": {
        "@type": "Organization",
        "name": "VinDynamics"
      },
      "alumniOf": {
        "@type": "CollegeOrUniversity",
        "name": "Thuy Loi University"
      },
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Thanh Xuan",
        "addressRegion": "Hanoi",
        "addressCountry": "VN"
      },
      "sameAs": [
        "https://github.com/fong-AI",
        "https://www.linkedin.com/in/phong-pham-ai-dev-121910f"
      ],
      "knowsAbout": [
        "Multi-Agent Architectures & Orchestration",
        "Google Agent Development Kit (ADK)",
        "Model Context Protocol (MCP)",
        "Agent-to-Agent (A2A) Protocol",
        "Retrieval-Augmented Generation (RAG)",
        "LlamaIndex & Qdrant",
        "Large Language Models (LLMs & VLMs)",
        "Embodied AI & Humanoid Robotics (Dyno)",
        "Edge Perception & Computer Vision",
        "FastAPI & Docker"
      ],
      "email": "phongpg2003@gmail.com"
    }
  ]
}
</script>`

const markdownPayload = `# Pham Gia Phong — AI Engineer (LLM & Agentic Systems)

> phamgiaphong.ai — AI Engineer specializing in LLMs, Multi-Agent Systems & Enterprise RAG.
> Google ADK orchestration, Model Context Protocol (MCP), offline edge AI pipelines on Dyno Humanoid.

- Pham Gia Phong is an AI Engineer at VinDynamics (subsidiary of Vingroup).
- Practice: Specializes in LLM multi-agent orchestration, enterprise RAG, and embodied AI pipelines.
- Multi-Agent: Architected MM Mega Market VN shopping assistant with Google ADK, RAG (LlamaIndex), and A2A protocol with context caching.
- Enterprise RAG: Designed Magenest AI Knowledge Hub managing 300+ vector collections with Semantic Router and Claude MCP server.
- Legal AI: Awarded 1st Place in Legal Chatbot Competition (AI Guru 2026) with 95% digitization accuracy.
- Embodied AI (Domain Advantage): Built end-to-end offline AI software pipeline for Dyno Humanoid Robot deployed at Vinpearl Safari Phu Quoc and Vin33 VIP event.
- Education: Bachelor of AI & Data Science, Thuy Loi University (GPA 3.4/4.0).
- Location: Thanh Xuan, Hanoi, Vietnam.
- Contact: phongpg2003@gmail.com | (+84) 374 690 918 | GitHub: fong-AI`

const mcpPayload = `// Model Context Protocol (MCP) tool server manifest
// Streamable HTTP endpoint: https://phamgiaphong.ai/api/mcp/

{
  "mcpServers": {
    "phamgiaphong-agent": {
      "command": "npx",
      "args": ["-y", "@fong-ai/mcp-server"],
      "tools": [
        {
          "name": "a2a_dispatch_subtask",
          "description": "Dispatch subtasks across Google ADK multi-agent network with context caching.",
          "inputSchema": {
            "type": "object",
            "properties": {
              "task": { "type": "string" },
              "agent_type": { "type": "string" }
            },
            "required": ["task"]
          }
        },
        {
          "name": "rag_knowledge_query",
          "description": "Query 300+ enterprise vector collections with dense retrieval and semantic reranking.",
          "inputSchema": {
            "type": "object",
            "properties": {
              "query": { "type": "string" },
              "collection": { "type": "string", "default": "all" }
            },
            "required": ["query"]
          }
        },
        {
          "name": "dyno_robot_telemetry",
          "description": "Inspect real-time inference loop latency, perception status, and edge VLM weights on Dyno Humanoid.",
          "inputSchema": {
            "type": "object",
            "properties": {
              "module": { "type": "string", "enum": ["vlm", "facial_rec", "control_bus"] }
            }
          }
        },
        {
          "name": "get_contact_channel",
          "description": "Retrieve direct line (phongpg2003@gmail.com) for engineering collaboration."
        }
      ]
    }
  }
}`

export default function MachineLens() {
  const [copiedTab, setCopiedTab] = useState<string | null>(null)

  const copyToClipboard = (text: string, tab: string) => {
    navigator.clipboard.writeText(text)
    setCopiedTab(tab)
    setTimeout(() => setCopiedTab(null), 2000)
  }

  return (
    <section
      id="machine-lens"
      className="relative scroll-mt-20 border-b border-[rgba(244,245,247,0.08)] py-20 md:py-28"
    >
      <span
        aria-hidden="true"
        className="absolute -left-14 top-10 hidden h-[9px] w-[9px] -translate-x-[4px] border border-[rgba(244,245,247,0.25)] bg-[#131519] md:block"
      />

      {/* Section Header */}
      <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
        <p className="label-mono text-[#7E8695]">
          the machine lens — what the readers read
        </p>
        <p className="label-mono text-[11px] text-[#7E8695]">
          same payload · three real representations · nothing mocked
        </p>
      </div>

      {/* Accordion Exhibit */}
      <div className="border border-[rgba(244,245,247,0.16)] bg-[#0B0C0E]">
        
        {/* 01. Rendered JSON-LD */}
        <details
          name="machine-lens"
          open
          className="group/view border-b border-[rgba(244,245,247,0.08)] last:border-b-0"
        >
          <summary className="flex cursor-pointer flex-wrap items-baseline gap-x-6 gap-y-1 px-6 py-5 transition-colors hover:bg-[#131519] md:px-8 [&::-webkit-details-marker]:hidden">
            <span className="font-mono text-[11px] text-[#AEB4BD]">01</span>
            <span className="text-[15px] font-semibold tracking-[-0.01em] text-[#F4F5F7]">
              rendered json-ld
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#7E8695]">
              structured data, served on every route
            </span>
            <span className="ml-auto font-mono text-[11px] text-[#7E8695] transition-transform duration-300 group-open/view:rotate-90">
              →
            </span>
          </summary>
          <div className="border-t border-[rgba(244,245,247,0.08)]">
            <pre className="max-h-[360px] overflow-auto px-6 py-5 font-mono text-[11px] leading-relaxed text-[#C6CAD2] md:px-8">
              {jsonLdPayload}
            </pre>
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-t border-[rgba(244,245,247,0.08)] px-6 py-3 md:px-8">
              <span className="label-mono text-[11px] text-[#7E8695]">
                verify: view-source on any route
              </span>
              <button
                type="button"
                onClick={() => copyToClipboard(jsonLdPayload, "jsonld")}
                className="label-mono flex items-center gap-1.5 text-[11px] text-[#AEB4BD] hover:text-[#F4F5F7]"
              >
                {copiedTab === "jsonld" ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-400" />
                    <span>copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>copy json-ld</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </details>

        {/* 02. Markdown Mirror */}
        <details
          name="machine-lens"
          className="group/view border-b border-[rgba(244,245,247,0.08)] last:border-b-0"
        >
          <summary className="flex cursor-pointer flex-wrap items-baseline gap-x-6 gap-y-1 px-6 py-5 transition-colors hover:bg-[#131519] md:px-8 [&::-webkit-details-marker]:hidden">
            <span className="font-mono text-[11px] text-[#AEB4BD]">02</span>
            <span className="text-[15px] font-semibold tracking-[-0.01em] text-[#F4F5F7]">
              markdown mirror
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#7E8695]">
              the whole portfolio, plain text for agents
            </span>
            <span className="ml-auto font-mono text-[11px] text-[#7E8695] transition-transform duration-300 group-open/view:rotate-90">
              →
            </span>
          </summary>
          <div className="border-t border-[rgba(244,245,247,0.08)]">
            <pre className="max-h-[360px] overflow-auto px-6 py-5 font-mono text-[11px] leading-relaxed text-[#C6CAD2] md:px-8">
              {markdownPayload}
            </pre>
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-t border-[rgba(244,245,247,0.08)] px-6 py-3 md:px-8">
              <span className="label-mono text-[11px] text-[#7E8695]">
                served live at /llms.txt
              </span>
              <button
                type="button"
                onClick={() => copyToClipboard(markdownPayload, "md")}
                className="label-mono flex items-center gap-1.5 text-[11px] text-[#AEB4BD] hover:text-[#F4F5F7]"
              >
                {copiedTab === "md" ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-400" />
                    <span>copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>copy markdown</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </details>

        {/* 03. MCP · Agent Protocol */}
        <details
          name="machine-lens"
          className="group/view border-b border-[rgba(244,245,247,0.08)] last:border-b-0"
        >
          <summary className="flex cursor-pointer flex-wrap items-baseline gap-x-6 gap-y-1 px-6 py-5 transition-colors hover:bg-[#131519] md:px-8 [&::-webkit-details-marker]:hidden">
            <span className="font-mono text-[11px] text-[#AEB4BD]">03</span>
            <span className="text-[15px] font-semibold tracking-[-0.01em] text-[#F4F5F7]">
              mcp · tool server
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#7E8695]">
              the manifest autonomous agents fetch
            </span>
            <span className="ml-auto font-mono text-[11px] text-[#7E8695] transition-transform duration-300 group-open/view:rotate-90">
              →
            </span>
          </summary>
          <div className="border-t border-[rgba(244,245,247,0.08)]">
            <pre className="max-h-[360px] overflow-auto px-6 py-5 font-mono text-[11px] leading-relaxed text-[#C6CAD2] md:px-8">
              {mcpPayload}
            </pre>
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-t border-[rgba(244,245,247,0.08)] px-6 py-3 md:px-8">
              <span className="label-mono text-[11px] text-[#7E8695]">
                public tool server — /api/mcp/
              </span>
              <button
                type="button"
                onClick={() => copyToClipboard(mcpPayload, "mcp")}
                className="label-mono flex items-center gap-1.5 text-[11px] text-[#AEB4BD] hover:text-[#F4F5F7]"
              >
                {copiedTab === "mcp" ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-400" />
                    <span>copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>copy manifest</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </details>

      </div>
    </section>
  )
}
