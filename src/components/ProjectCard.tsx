import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import ProjectArt from "./ProjectArt";

type Props = { project: Project; large?: boolean };

export default function ProjectCard({ project, large }: Props) {
  return (
    <article className="group lift relative flex h-full flex-col overflow-hidden rounded-3xl bg-white">
      <div className="relative">
        <ProjectArt project={project} className={`w-full ${large ? "h-60 lg:h-[24rem]" : "h-44"}`} />
        {project.status && <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-deep">{project.status}</span>}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className={large ? "text-3xl" : "text-xl"}>{project.title}</h3>
        <p className={`mt-2 text-deep/75 ${large ? "text-lg" : "text-[.95rem]"}`}>{project.summary}</p>
        <ul aria-label="Topics" className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((t) => <li key={t} className="tag">{t}</li>)}
        </ul>
        {project.github && (
          <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} repository`} className="mt-auto inline-flex items-center gap-1 self-start pt-5 font-semibold text-royal">
            View repo <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
