export interface SkillGroup {
  name: string
  color: string
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    name: "LLM & Agentic Systems",
    color: "violet",
    skills: ["RAG", "LlamaIndex", "Google ADK", "MCP Server", "A2A Protocol", "Multi-Agent Architectures", "Prompt Engineering"],
  },
  {
    name: "AI / ML & Computer Vision",
    color: "blue",
    skills: ["PyTorch", "TensorFlow", "Hugging Face", "Computer Vision", "Facial Recognition", "Fine-tuning VLMs/LLMs", "NLP", "Knowledge Graph"],
  },
  {
    name: "Edge AI & Robotics",
    color: "cyan",
    skills: ["Offline AI Pipelines", "Perception & Control", "Embedded Systems (RPi, Orange Pi)", "ONNX Runtime", "Edge VLMs"],
  },
  {
    name: "Programming Languages",
    color: "emerald",
    skills: ["Python", "C++", "C#", "SQL", "TypeScript", "JavaScript"],
  },
  {
    name: "Backend & Database",
    color: "orange",
    skills: ["FastAPI", "Flask", "PostgreSQL", "MongoDB", "Qdrant", "Redis", "REST APIs", "WebSocket", "Odoo ERP"],
  },
  {
    name: "Deployment, Cloud & Automation",
    color: "pink",
    skills: ["Docker", "AWS", "Google Cloud", "CMC Cloud", "n8n", "Make", "Web Scraping", "Git"],
  },
]

