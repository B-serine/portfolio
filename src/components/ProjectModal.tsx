"use client";
/* eslint-disable @next/next/no-img-element */
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, Code2, ExternalLink, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { profile } from "@/data/profile";
import { categories, type Project } from "@/data/projects";
import ProjectArt from "./ProjectArt";

type Props = { project: Project; onClose: () => void; onStep: (dir: number) => void };

export default function ProjectModal({ project, onClose, onStep }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);

  // A native dialog traps focus, closes on Escape and restores focus for us.
  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      d?.close();
    };
  }, []);
  useEffect(() => { body.current?.scrollTo(0, 0); }, [project.id]);

  const missing = [
    !project.technologies.length && "technologies",
    !project.contribution && "my contribution",
    !project.images.length && "screenshots",
  ].filter(Boolean) as string[];

  const Block = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <section className="mt-6">
      <h4 className="font-display text-lg text-royal">{title}</h4>
      <div className="mt-1 text-deep/85">{children}</div>
    </section>
  );

  return (
    <dialog ref={ref} aria-labelledby="project-title" onClose={onClose} onClick={(e) => e.target === e.currentTarget && onClose()}
      className="m-auto w-[min(44rem,calc(100%-1.5rem))] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-deep/75 backdrop:backdrop-blur-sm">
      <motion.div initial={{ opacity: 0, y: 30, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.3 }}
        className="relative overflow-hidden rounded-[2rem] bg-white text-deep shadow-2xl">
        <button type="button" onClick={onClose} aria-label="Close details" className="absolute top-3 right-3 z-10 grid size-11 cursor-pointer place-items-center rounded-full bg-white text-deep shadow-lg"><X size={20} /></button>
        <div ref={body} className="max-h-[calc(100dvh-7rem)] overflow-y-auto">
          <ProjectArt project={project} className="h-44 w-full sm:h-60" />
          <div className="p-6 sm:p-8">
            <p className="text-sm font-semibold text-royal">{project.categories.map((c) => categories.find((x) => x.id === c)!.label).join(" and ")}</p>
            <h3 id="project-title" className="mt-1 text-3xl">{project.title}</h3>
            <p className="mt-3 text-sm"><strong>Status:</strong> {project.status ?? "Not specified"}</p>
            <Block title="The problem">{project.problem}</Block>
            <Block title="Solution and approach">{project.solution}</Block>
            {project.technologies.length > 0 && <Block title="Technologies used"><ul className="flex flex-wrap gap-1.5">{project.technologies.map((t) => <li key={t} className="tag">{t}</li>)}</ul></Block>}
            {project.contribution && <Block title="My contribution">{project.contribution}</Block>}
            {project.images.length > 1 && <Block title="Screenshots"><div className="grid gap-3 sm:grid-cols-2">{project.images.slice(1).map((src, i) => <img key={src} src={src} alt={`${project.title} screenshot ${i + 2}`} className="rounded-xl" />)}</div></Block>}
            <Block title="Topics"><ul className="flex flex-wrap gap-1.5">{project.tags.map((t) => <li key={t} className="tag">{t}</li>)}</ul></Block>
            {missing.length > 0 && <p className="mt-6 rounded-2xl bg-mist p-4 text-sm">Still to be added for this project: {missing.join(", ")}.{!project.images.length && " The artwork above is an illustration."}</p>}
            <div className="mt-6 flex flex-wrap gap-3">
              <a className="btn btn-royal" href={project.github || profile.github} target="_blank" rel="noopener noreferrer"><Code2 size={18} aria-hidden="true" />{project.github ? "View code on GitHub" : "Browse my GitHub"}</a>
              {project.demo && <a className="btn btn-line" href={project.demo} target="_blank" rel="noopener noreferrer"><ExternalLink size={18} aria-hidden="true" />Live demo</a>}
            </div>
          </div>
        </div>
        <div className="flex justify-between border-t border-deep/10 p-2">
          <button type="button" className="btn" onClick={() => onStep(-1)}><ChevronLeft size={18} aria-hidden="true" />Previous</button>
          <button type="button" className="btn" onClick={() => onStep(1)}>Next<ChevronRight size={18} aria-hidden="true" /></button>
        </div>
      </motion.div>
    </dialog>
  );
}
