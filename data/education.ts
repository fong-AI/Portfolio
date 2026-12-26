export interface EducationItem {
  degree: string
  institution: string
  period: string
  major: string
  gpa: string
}

export interface AwardItem {
  title: string
  issuer: string
  date: string
  description: string
  rank?: string
}

export interface CertificationGroup {
  issuer: string
  items: string[]
}

export const educationData: EducationItem[] = [
  {
    degree: "Bachelor of Artificial Intelligence and Data Science",
    institution: "Thuy Loi University",
    period: "Oct 2021 – Aug 2025",
    major: "Artificial Intelligence and Data Science",
    gpa: "3.4 / 4.0",
  },
]

export const awardsData: AwardItem[] = [
  {
    title: "1st Place – Legal Chatbot Development Competition for Businesses",
    issuer: "AI Guru",
    date: "Jul 2026",
    description: "Ranked #1 for building an AI chatbot accurately retrieving and answering questions from Vietnamese legal documents.",
    rank: "1st Place (Champion)",
  },
]

export const certificationsData: CertificationGroup[] = [
  {
    issuer: "AWS × DeepLearning.AI",
    items: [
      "Generative AI with Large Language Models",
      "Introduction to Generative AI",
      "Generative AI for Developers",
      "Intro to Machine Learning",
      "Intro to Deep Learning",
    ],
  },
]
