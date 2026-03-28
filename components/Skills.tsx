import { skillGroups } from "@/data/skills"

const colorMap: Record<string, { card: string; title: string; badge: string }> = {
  violet: {
    card: "border-violet-500/20 hover:border-violet-500/40",
    title: "text-violet-400",
    badge: "bg-violet-500/15 text-violet-300 border border-violet-500/20",
  },
  blue: {
    card: "border-blue-500/20 hover:border-blue-500/40",
    title: "text-blue-400",
    badge: "bg-blue-500/15 text-blue-300 border border-blue-500/20",
  },
  emerald: {
    card: "border-emerald-500/20 hover:border-emerald-500/40",
    title: "text-emerald-400",
    badge: "bg-emerald-500/15 text-emerald-300 border border-emerald-500/20",
  },
  orange: {
    card: "border-orange-500/20 hover:border-orange-500/40",
    title: "text-orange-400",
    badge: "bg-orange-500/15 text-orange-300 border border-orange-500/20",
  },
  pink: {
    card: "border-pink-500/20 hover:border-pink-500/40",
    title: "text-pink-400",
    badge: "bg-pink-500/15 text-pink-300 border border-pink-500/20",
  },
  cyan: {
    card: "border-cyan-500/20 hover:border-cyan-500/40",
    title: "text-cyan-400",
    badge: "bg-cyan-500/15 text-cyan-300 border border-cyan-500/20",
  },
}

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-6 max-w-6xl mx-auto">
      <div className="mb-10">
        <h2 className="text-2xl font-bold text-white">Skills & Technologies</h2>
        <p className="text-zinc-500 mt-1 text-sm">Tools and technologies I work with</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {skillGroups.map((group) => {
          const colors = colorMap[group.color] ?? colorMap.violet
          return (
            <div
              key={group.name}
              className={`p-6 rounded-xl border bg-zinc-900/40 transition-all duration-200 hover:bg-zinc-900/60 ${colors.card}`}
            >
              <h3 className={`font-semibold text-sm mb-4 ${colors.title}`}>
                {group.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium ${colors.badge}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
