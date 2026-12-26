export interface Experience {
  role: string
  company: string
  companyUrl?: string
  period: string
  bullets: string[]
  isCurrent?: boolean
}

export const experiences: Experience[] = [
  {
    role: "AI Engineer",
    company: "VinDynamics",
    period: "May 2026 – Present",
    isCurrent: true,
    bullets: [
      "Built end-to-end offline AI pipeline for Dyno robot (Vinpearl Safari Phu Quoc), integrating fine-tuned edge VLMs/LLMs with perception & control modules.",
      "Deployed real-time facial recognition system for VIP check-in at Vin33 event, achieving high verification accuracy.",
    ],
  },
  {
    role: "AI Engineer Leader",
    company: "Magenest",
    period: "August 2025 – April 2026",
    bullets: [
      "Architected multi-agent AI system for MMVN using Google ADK, RAG, and A2A protocol to automate product inquiry, ordering, and payment.",
      "Optimized corporate ERP systems by integrating AI into Odoo platform, featuring RAG-based chatbot for internal knowledge retrieval.",
      "Led internal AI-assisted coding training, improving team SDLC productivity.",
      "Deployed production systems on CMC Cloud (Docker) with automated multi-format document pipelines for LLM ingestion.",
    ],
  },
  {
    role: "AI Engineer (Full-time)",
    company: "CMC ATI",
    companyUrl: "https://cmcati.vn",
    period: "January 2025 – June 2025",
    bullets: [
      "Deployed AI models on embedded systems (Raspberry Pi, Orange Pi) and validated virtual assistant for National Assembly operations.",
      "Analyzed and documented the functionality and usage of the company's AI products.",
    ],
  },
  {
    role: "AI Engineer (Part-time, Evenings)",
    company: "CES Global",
    companyUrl: "https://cesglobal.com.vn",
    period: "November 2024 – June 2025",
    bullets: [
      "Developed and optimized chatbot systems (AIGate, CESEdu) and voice-enabled AI apps using LLM APIs, including UI programming and personal productivity tools.",
      "Streamlined departmental workflows and data collection using n8n, Make, and web scraping techniques.",
    ],
  },
  {
    role: "Computer Modeling and Simulation",
    company: "Across Lab",
    companyUrl: "https://across-lab.org",
    period: "October 2023 – September 2024",
    bullets: [
      "Built VR simulation models (Gama/Gaml, QGIS, Unity) for research project.",
    ],
  },
]

