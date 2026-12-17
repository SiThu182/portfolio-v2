import Image from "next/image";
import type { FeaturedProject } from "./project-data";

export default function ProjectCaseStudy({ project }: { project: FeaturedProject }) {
  const sections = [
    { label: "Business problem", content: project.problem },
    { label: "My responsibilities", content: project.responsibilities },
    { label: "Technical architecture", content: project.architecture },
    { label: "Engineering challenges", content: project.challenges },
    { label: "Security and reliability", content: project.reliability },
  ];

  return (
    <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-800">
      <p className="text-sm leading-6 text-slate-700 dark:text-slate-300">
        <strong>Status</strong> · {project.status}
      </p>
      <ul aria-label="Key functionality" className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-slate-700 dark:text-slate-300">
        {project.features.map((item) => <li key={item}>{item}</li>)}
      </ul>
      <details className="mt-4">
        <summary className="w-fit cursor-pointer rounded text-sm font-bold text-cyan-700 dark:text-cyan-300">
          Read case study<span className="sr-only"> for {project.title}</span>
        </summary>
        <dl className="mt-4 grid gap-4">
          {sections.map(({ label, content }) => (
            <div key={label}>
              <dt className="font-semibold text-slate-950 dark:text-white">{label}</dt>
              <dd className="mt-1 leading-7 text-slate-700 dark:text-slate-300">{content}</dd>
            </div>
          ))}
        </dl>
        {project.screenshots?.length ? (
          <div className="mt-5">
            <h4 className="font-semibold text-slate-950 dark:text-white">Screenshots</h4>
            <ul className="mt-3 grid gap-4">
              {project.screenshots.map(({ src, alt, width, height }) => (
                <li key={src}>
                  <Image src={src} alt={alt} width={width} height={height} className="h-auto max-w-full rounded-xl" />
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </details>
    </div>
  );
}
