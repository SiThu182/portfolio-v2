import { TiltCard } from "./motion-kit";

const skillGroups = [
  {
    title: "AI & Business Automation",
    skills: [
      "OpenAI API integration",
      "LLM-powered applications",
      "Deterministic template-based response systems",
      "AI usage tracking and cost control",
      "Human handoff workflows",
      "Speech recognition integration",
    ],
  },
  {
    title: "Frontend",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Vue.js",
      "React Native",
    ],
  },
  {
    title: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "PHP",
      "Laravel",
      "REST APIs",
      "Authentication and authorization",
    ],
  },
  {
    title: "Database",
    skills: [
      "PostgreSQL",
      "Supabase",
      "MySQL",
      "Prisma",
      "Row-Level Security",
      "Multi-tenant architecture",
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      "AWS EC2",
      "AWS S3",
      "Ubuntu",
      "Apache",
      "PM2",
      "SSL",
      "GitHub Actions",
      "Azure DevOps",
      "Vercel",
    ],
  },
  {
    title: "Engineering Practices",
    skills: [
      "Automated testing",
      "API security",
      "Database transactions",
      "Integration testing",
      "Production deployment",
      "Git workflows",
    ],
  },
  {
    title: "AI-assisted development tools",
    skills: [
      "GitHub Copilot",
      "Claude Code",
      "Codex",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="section-shell bg-white/60 dark:bg-slate-950/30">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 id="skills-heading" className="text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
          Technical Skills
        </h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <TiltCard
              key={group.title}
              className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-[border-color,box-shadow] hover:border-cyan-300 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/72 dark:hover:border-cyan-700"
            >
              <h3 className="text-lg font-bold text-slate-950 dark:text-white">{group.title}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                    {skill}
                  </li>
                ))}
              </ul>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
