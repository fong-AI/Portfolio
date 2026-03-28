import { experiences } from "@/data/experience"

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-6 max-w-6xl mx-auto">
      <div className="mb-10">
        <h2 className="text-2xl font-bold text-white">Work Experience</h2>
        <p className="text-zinc-500 mt-1 text-sm">Where I&apos;ve worked and what I&apos;ve built</p>
      </div>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-0 top-2 bottom-2 w-px bg-white/8 ml-[7px] hidden md:block" />

        <div className="flex flex-col gap-8">
          {experiences.map((exp, index) => (
            <div key={index} className="md:pl-10 relative group">
              {/* Timeline dot */}
              <div className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-violet-500 bg-zinc-950 hidden md:block group-hover:bg-violet-500 transition-colors" />

              <div className="p-6 rounded-xl border border-white/8 bg-zinc-900/40 hover:border-white/15 hover:bg-zinc-900/60 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-4">
                  <div>
                    <h3 className="font-semibold text-white">{exp.role}</h3>
                    {exp.companyUrl ? (
                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-violet-400 hover:text-violet-300 transition-colors"
                      >
                        {exp.company} ↗
                      </a>
                    ) : (
                      <span className="text-sm text-violet-400">{exp.company}</span>
                    )}
                  </div>
                  <span className="text-xs text-zinc-500 font-mono whitespace-nowrap pt-0.5">
                    {exp.period}
                  </span>
                </div>

                <ul className="flex flex-col gap-2">
                  {exp.bullets.map((bullet, i) => (
                    <li key={i} className="flex gap-2.5 text-sm text-zinc-400 leading-relaxed">
                      <span className="text-violet-500 mt-1.5 shrink-0">▸</span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
