export interface Metric {
  value: string
  label: string
  detail?: string
}

export const personal = {
  name: "Pham Gia Phong",
  title: "AI Engineer",
  roleTag: "LLM / Multi-Agent • Enterprise RAG • MCP • Embodied AI",
  bio: "AI Engineer specializing in Large Language Models, Multi-Agent Orchestration (Google ADK, LangGraph), and Enterprise RAG systems (300+ vector collections, MCP server). Strong technical range spanning from distributed cloud agent networks to low-latency edge deployment on humanoid robotic platforms. Delivered production systems for MM Mega Market, Magenest, Ministry of Justice, National Assembly, and VinDynamics.",
  github: "https://github.com/fong-AI",
  email: "phongpg2003@gmail.com",
  phone: "096 195 0403",
  linkedin: "https://www.linkedin.com/in/phong-pham-ai-dev-121910f",
  location: "100 Nguyen Huy Tuong, Thanh Xuan, Ha Noi",
  currentRole: "AI Engineer (LLM & Agentic Systems)",
  available: true,
  statusText: "AI Engineer (LLM & Multi-Agent) • Open for High-Impact Projects",
  metrics: [
    { value: "2+ Yrs", label: "Production AI Experience", detail: "LLM, Multi-Agent & RAG" },
    { value: "1st Place", label: "Legal AI Chatbot Champion", detail: "AI Guru Competition 2026" },
    { value: "300+", label: "RAG Vector Collections", detail: "AI Knowledge Hub" },
    { value: "12,000+", label: "Active Platform Users", detail: "CES EduAI Platform" },
  ] as Metric[],
  coreTech: [
    "Google ADK",
    "Multi-Agent Systems",
    "RAG & LlamaIndex",
    "MCP Server & A2A",
    "FastAPI & Docker",
    "Edge VLMs & Robotics",
  ],
}


