export interface Project {
  title: string
  subtitle?: string
  role?: string
  description: string
  bullets?: string[]
  tags: string[]
  category: "robotics" | "agents" | "enterprise"
  github?: string
  demo?: string
  featured?: boolean
  impact?: string
}

export const projectCategories = [
  { id: "all", label: "All Projects" },
  { id: "robotics", label: "Edge AI & Robotics" },
  { id: "agents", label: "LLM & Multi-Agent" },
  { id: "enterprise", label: "Enterprise & Legal" },
] as const

export const projects: Project[] = [
  {
    title: "MMVN Chatbot Agent",
    subtitle: "Autonomous Multi-Agent Assistant for MM Mega Market Vietnam",
    role: "AI Engineer Lead",
    description: "Architected multi-agent shopping assistant for MM Mega Market Vietnam using Google ADK, handling product search, cart management, and automated checkout via bilingual (VN/EN) conversation.",
    bullets: [
      "Architected multi-agent orchestration achieving 95% agent routing & tool-call accuracy across Catalog Search, Cart, and Checkout.",
      "Integrated LlamaIndex RAG achieving 91% policy/promotion faithfulness, with latency cut from 15.7s to 7.3s and 10% token cost reduction via context caching.",
      "Scaled to handle high-throughput customer interactions with deterministic state validation.",
    ],
    tags: ["Google ADK", "Multi-Agent", "RAG", "LlamaIndex", "A2A Protocol", "Docker", "Python"],
    category: "agents",
    demo: "https://online.mmvietnam.com/",
    featured: true,
    impact: "95% Tool Accuracy • 91% Faithfulness • 15.7s→7.3s Latency",
  },
  {
    title: "AI KnowLedge Hub",
    subtitle: "Enterprise RAG & MCP Platform @ Magenest",
    role: "AI Engineer Lead",
    description: "Built Magenest's enterprise RAG knowledge platform, managing 300+ project collections with high-throughput semantic search across multi-format documents and Model Context Protocol integration.",
    bullets: [
      "Achieved 91% retrieval hit rate across 300+ project repositories using dual Qdrant and pgvector hybrid search.",
      "Designed Semantic Router for automatic query routing and MCP Server integration for seamless RAG within Claude UI.",
      "Deployed production architecture with FastAPI, Qdrant vector database, and PostgreSQL on cloud infrastructure.",
    ],
    tags: ["FastAPI", "MCP Server", "Semantic Router", "Qdrant", "PostgreSQL", "RAG", "Multi-Model Chat"],
    category: "agents",
    demo: "https://knowledgehub.izysync.com/",
    featured: true,
    impact: "91% Retrieval Hit Rate • 300+ Repos • Claude MCP Server",
  },
  {
    title: "AI Chatbot (CLS)",
    subtitle: "National Legal Intelligence & Knowledge Graph",
    role: "AI Engineer",
    description: "Built AI legal assistant combining LLM, NLP, and Knowledge Graph to eliminate hallucination in Vietnamese legal document analysis. Awarded 1st Place at Legal Chatbot Competition 2026.",
    bullets: [
      "Achieved 95% accuracy in document digitization, 90% in clause cross-referencing, 85% in conflict detection.",
      "Piloted and validated by the Ministry of Justice and National Assembly.",
      "Awarded 1st Place in Legal Chatbot Development Competition for Businesses (Jul 2026 by AI Guru).",
    ],
    tags: ["LLM", "Knowledge Graph", "NLP", "FastAPI", "Python"],
    category: "enterprise",
    demo: "https://cls.cmcati.vn/",
    featured: true,
    impact: "1st Place Winner • 95% Digitization Accuracy • MoJ & National Assembly Pilot",
  },
  {
    title: "Dyno Humanoid Robot",
    subtitle: "Offline AI Pipeline & Embodied Hardware (Vinpearl Safari Phu Quoc)",
    role: "AI Engineer",
    description: "Built end-to-end offline AI software pipeline for Dyno, VinDynamics' first humanoid robot, integrating fine-tuned edge VLMs/LLMs with perception and control modules for real-world physical deployment.",
    bullets: [
      "Integrated fine-tuned edge VLMs/LLMs with perception & control modules for offline robotic interaction.",
      "Developed and deployed real-time facial recognition model for VIP delegate check-in at Vin33 event.",
      "Developed remote monitoring dashboard enabling real-time log tracking, system metrics visualization, and network traffic management.",
    ],
    tags: ["Edge VLMs/LLMs", "Embodied AI", "Perception & Control", "Computer Vision", "Real-time Dashboard"],
    category: "robotics",
    featured: true,
    impact: "Vinpearl Safari Phu Quoc Deployment • Vin33 VIP Check-in",
  },
  {
    title: "AI Web (CES Edu, AI Gate)",
    subtitle: "Large-Scale Multi-Model AI Education Platform",
    role: "AI Engineer",
    description: "Developed AI education platform integrating multi-model LLMs (GPT-4, Claude, Gemini) with 75+ templates for lesson planning, grading, and content creation.",
    bullets: [
      "Integrated multi-model LLMs with 75+ specialized educator templates.",
      "Scaled to 12,000+ users on subscription model with a 20% referral commission architecture.",
    ],
    tags: ["Laravel (PHP)", "Google OAuth 2.0", "GPT-4", "Claude", "Gemini", "MySQL"],
    category: "enterprise",
    demo: "https://ceseduai.vn/",
    featured: false,
    impact: "12,000+ Active Users • 75+ Educational Templates",
  },
]


