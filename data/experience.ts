export interface Experience {
  role: string
  company: string
  companyUrl?: string
  period: string
  bullets: string[]
}

// Thêm kinh nghiệm mới: copy 1 object và điền vào
export const experiences: Experience[] = [
  {
    role: "AI Engineer Lead",
    company: "Magenest",
    period: "Aug 2025 – Present",
    bullets: [
      "Architected AI Agent solution for MMVN using Google ADK, RAG, and MCP Server — automating product inquiry, order orchestration, and A2A-based payment processing.",
      "Integrated RAG-based chatbot into Odoo ERP for internal knowledge retrieval and automated document synthesis.",
      "Spearheaded internal AI-assisted coding training, optimizing SDLC and boosting team productivity.",
      "Engineered data preprocessing pipelines (DOCX, PDF, PPTX, XLSX → Markdown) for LLM input optimization; deployed via Docker on CMC Cloud.",
    ],
  },
  {
    role: "AI Engineer",
    company: "CES Global",
    companyUrl: "https://cesglobal.com.vn",
    period: "Nov 2024 – Jun 2025",
    bullets: [
      "Developed and optimized chatbot systems (AIGate, CESEdu) and voice-enabled AI apps using LLM APIs.",
      "Streamlined departmental workflows and data collection using n8n, Make, and web scraping.",
      "Authored comprehensive user manuals and system guides via GitBook.",
    ],
  },
  {
    role: "AI Engineer",
    company: "CMC ATI",
    companyUrl: "https://cmcati.vn",
    period: "Jan 2025 – Jun 2025",
    bullets: [
      "Deployed AI models on embedded systems (Raspberry Pi, Orange Pi).",
      "Tested and validated a virtual assistant system to support National Assembly operations.",
      "Analyzed and documented the functionality and usage of the company's AI products.",
    ],
  },
  {
    role: "Computer Modeling & Simulation",
    company: "Across Lab",
    companyUrl: "https://across-lab.org",
    period: "Oct 2023 – Sep 2024",
    bullets: [
      "Developed virtual reality game models using Gaml language and Gama platform.",
      "Created GIS shapefiles with QGIS to build the simulation model.",
      "Designed interactive environments with Unity connected to Gama models.",
    ],
  },
]
