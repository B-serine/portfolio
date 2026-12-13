"use client";
import { AnimatePresence, motion } from "motion/react";
import { Search } from "lucide-react";
import { useState } from "react";
import { categories, featuredIds, projects, type CategoryId } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";

const PAGE = 6;
const featured = featuredIds.map((id) => projects.find((p) => p.id === id)).filter((p) => p !== undefined);
const normalise = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

export default function Projects() {
  const [filter, setFilter] = useState<CategoryId | "all">("all");
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(PAGE);

  const q = normalise(query.trim());
  const browsing = filter === "all" && !q;
  // With no filter, the gallery lists what is not already featured above.
  const list = projects.filter(
    (p) =>
      (browsing ? !featuredIds.includes(p.id) : filter === "all" || p.categories.includes(filter)) &&
      (!q || normalise([p.title, p.summary, ...p.tags, ...p.technologies].join(" ")).includes(q)),
  );
  const shown = list.slice(0, limit);

  return (
    <section id="projects" className="section">
      <div className="wrap">
        <Reveal>
          <h2 className="h2">Projects</h2>
          <p className="mt-3 max-w-xl text-lg text-deep/75">Selected work first. Then explore all {projects.length} by field, or search for a topic.</p>
        </Reveal>

        <ul aria-label="Featured projects" className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {featured.map((p, i) => (
            <li key={p.id} className={i === 0 ? "md:col-span-2 lg:col-span-4" : i >= 5 ? "lg:col-span-3" : "lg:col-span-2"}>
              <Reveal className="h-full" delay={(i % 3) * 0.08}><ProjectCard project={p} large={i === 0} /></Reveal>
            </li>
          ))}
        </ul>

        <h3 className="mt-20 text-3xl">Explore everything</h3>
        <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {[{ id: "all" as const, label: "More work" }, ...categories].map((c) => (
              <button key={c.id} type="button" aria-pressed={filter === c.id} onClick={() => { setFilter(c.id); setLimit(PAGE); }}
                className={`min-h-11 cursor-pointer rounded-full px-4 text-sm font-semibold transition-colors ${filter === c.id ? "bg-deep text-white" : "bg-white hover:bg-blush"}`}>
                {c.label}
              </button>
            ))}
          </div>
          <label className="relative block lg:w-64">
            <span className="sr-only">Search projects</span>
            <Search size={18} aria-hidden="true" className="absolute top-1/2 left-4 -translate-y-1/2 text-royal" />
            <input type="search" value={query} onChange={(e) => { setQuery(e.target.value); setLimit(PAGE); }} placeholder="Search, e.g. NLP"
              className="min-h-11 w-full rounded-full border border-royal/30 bg-white pr-4 pl-11" />
          </label>
        </div>
        <p className="sr-only" role="status">{list.length} projects shown</p>

        <motion.ul layout className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((p) => (
              <motion.li layout key={p.id} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }}>
                <ProjectCard project={p} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
        {list.length === 0 && <p className="mt-6 rounded-3xl bg-white p-8 text-center">No project matches that search. Try another word or choose “More work”.</p>}
        {list.length > limit && (
          <div className="mt-8 text-center">
            <button type="button" className="btn btn-royal" onClick={() => setLimit(limit + PAGE)}>Show more projects ({list.length - limit} left)</button>
          </div>
        )}
      </div>
    </section>
  );
}
