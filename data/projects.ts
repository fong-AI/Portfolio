export interface Project {
  title: string
  description: string
  tags: string[]
  github?: string
  demo?: string
  featured?: boolean
}

// Thêm project mới: copy 1 object và điền thông tin vào
export const projects: Project[] = [
  {
    title: "AI KnowLedge Hub",
    description: "Magenest's internal knowledge management platform. Employees query 300+ project collections via AI using RAG + Qdrant. Supports multi-format uploads, multi-model chat (OpenAI, Gemini, Claude), Semantic Router, A2A agents, and MCP Server integration.",
    tags: ["FastAPI", "PostgreSQL", "React", "RAG", "Qdrant", "MCP Server", "A2A", "Docker"],
    demo: "https://knowledgehub.izysync.com/",
    featured: true,
  },
  {
    title: "MMVN Chatbot Agent",
    description: "AI shopping assistant for MM Mega Market Vietnam built on Google ADK. Multi-agent architecture with sub-agents for product search, cart, delivery, and A2A-based checkout. Integrates RAG via LlamaIndex for policies and supports VN/EN multilingual conversation.",
    tags: ["Google ADK", "RAG", "LlamaIndex", "A2A", "Docker", "Python"],
    demo: "https://online.mmvietnam.com/",
    featured: true,
  },
  {
    title: "AI Chatbot CLS (Legal)",
    description: "AI assistant for Vietnamese legal document analysis combining LLM, NLP, and a Knowledge Graph. Achieved 95% accuracy in document digitization, 90% in clause cross-referencing, 85% in legal conflict detection. Piloted by the Ministry of Justice and National Assembly.",
    tags: ["Python", "LLM", "NLP", "Knowledge Graph", "FastAPI"],
    demo: "https://cls.cmcati.vn/",
    featured: true,
  },
  {
    title: "CES EduAI Platform",
    description: "AI assistant platform for educators with 12,000+ users. Integrates GPT-4, Claude, and Gemini with 75+ specialized templates for lesson planning, exam generation, and STEAM content. Laravel backend with Google OAuth 2.0 and subscription model.",
    tags: ["Laravel (PHP)", "GPT-4", "Claude", "Gemini", "JavaScript", "MySQL"],
    demo: "https://ceseduai.vn/",
  },
  {
    title: "Media Pipeline (Theta Media)",
    description: "Automated AI video generation pipeline: YouTube transcripts → Gemini scripts → ElevenLabs TTS → Google Imagen scene illustrations → FFmpeg video compilation. Async processing with 30+ API key rotation for large-scale production.",
    tags: ["Python", "FastAPI", "Gemini", "ElevenLabs", "Leonardo AI", "FFmpeg"],
  },
  {
    title: "QuangBinh VR Simulation",
    description: "Virtual reality simulation of QuangBinh province for research at Across Lab. Built GIS-based models using Gaml/Gama, QGIS shapefiles, and Unity for interactive game environment.",
    tags: ["Unity", "Gaml", "Gama", "QGIS", "C#"],
    github: "https://github.com/ACROSS-Lab/QuangBinhProject",
  },
]
