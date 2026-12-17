import ProjectCaseStudy from "./ProjectCaseStudy";
import { TiltCard } from "./motion-kit";
import { additionalProjects, featuredProjects, type Project } from "./project-data";

const cardClass = "rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-[border-color,box-shadow] hover:border-cyan-300 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/72 dark:hover:border-cyan-700";
const headingClass = "text-4xl font-bold tracking-tight text-slate-950 dark:text-white";

function ProjectSummary({ project }: { project: Project }) {
  return (
    <>
      <p className="text-sm font-bold text-cyan-700 dark:text-cyan-300">{project.type}</p>
      <h3 className="mt-2 text-2xl font-bold text-slate-950 dark:text-white">{project.title}</h3>
      <p className="mt-4 leading-7 text-slate-700 dark:text-slate-300">{project.description}</p>
      <ul aria-label="Technology stack" className="mt-5 flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <li key={tech} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            {tech}
          </li>
        ))}
      </ul>
      {project.link && (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-block rounded-full border border-slate-200 px-3 py-1 text-sm font-semibold text-slate-700 transition hover:border-cyan-700 hover:text-cyan-700 dark:border-slate-700 dark:text-slate-200 dark:hover:border-cyan-300 dark:hover:text-cyan-300"
        >
          Visit {project.title}<span className="sr-only"> (opens in a new tab)</span>
        </a>
      )}
    </>
  );
}

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="featured-heading" className="section-shell">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 id="featured-heading" className={headingClass}>Featured Projects</h2>
        <div className="mt-10 grid items-start gap-5 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <TiltCard key={project.title} className={index === 0 ? cardClass + " md:col-span-2" : cardClass}>
              <ProjectSummary project={project} />
              <ProjectCaseStudy project={project} />
            </TiltCard>
          ))}
        </div>

        <h2 className={headingClass + " mt-16"}>Additional Projects</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {additionalProjects.map((project) => (
            <TiltCard key={project.title} className={cardClass}>
              <ProjectSummary project={project} />
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
