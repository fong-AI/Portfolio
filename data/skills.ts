export interface SkillGroup {
  name: string
  color: string
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    name: "AI & LLM",
    color: "violet",
    skills: ["LangChain", "Google ADK", "RAG", "Qdrant", "LlamaIndex", "MCP Server", "A2A Protocol", "OpenAI API", "Gemini", "Claude API", "ONNX Runtime", "Hugging Face"],
  },
  {
    name: "Python Ecosystem",
    color: "blue",
    skills: ["Python", "FastAPI", "Flask", "Pandas", "NumPy", "TensorFlow", "PyTorch", "Scikit-learn"],
  },
  {
    name: "Backend & Database",
    color: "emerald",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Docker", "REST API", "WebSocket", "Odoo"],
  },
  {
    name: "Frontend",
    color: "orange",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
  },
  {
    name: "Automation & Tools",
    color: "pink",
    skills: ["n8n", "Make", "Web Scraping", "FFmpeg", "ElevenLabs TTS", "Google Imagen", "Leonardo AI"],
  },
  {
    name: "DevOps & Cloud",
    color: "cyan",
    skills: ["Git", "GitHub", "GitLab", "Docker", "AWS", "Google Cloud", "CMC Cloud", "Linux"],
  },
]
