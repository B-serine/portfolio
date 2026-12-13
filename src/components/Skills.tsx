"use client";
import { AnimatePresence, motion } from "motion/react";
import { AppWindow, BrainCircuit, ChartScatter, Code2, Database, ScanEye } from "lucide-react";
import { useState } from "react";
import { skillGroups } from "@/data/skills";
import Reveal from "./Reveal";

const icons = { code: Code2, data: ChartScatter, brain: BrainCircuit, eye: ScanEye, app: AppWindow, database: Database };

export default function Skills() {
  const [id, setId] = useState(skillGroups[0].id);
  const group = skillGroups.find((g) => g.id === id)!;

  return (
    <section id="skills" className="section bg-white">
      <div className="wrap">
        <Reveal>
          <h2 className="h2">Technical skills</h2>
          <p className="mt-3 text-lg text-deep/75">Pick a field to see the tools I work with.</p>
        </Reveal>
        <div className="mt-10 grid gap-6 lg:grid-cols-[18rem_1fr]">
          <div role="group" aria-label="Skill categories" className="grid grid-cols-2 gap-2 lg:grid-cols-1 lg:content-start">
            {skillGroups.map((g) => {
              const Icon = icons[g.icon];
              const on = g.id === id;
              return (
                <button key={g.id} type="button" aria-pressed={on} onClick={() => setId(g.id)}
                  className={`relative flex cursor-pointer items-center gap-3 rounded-2xl p-3 text-left text-sm font-semibold transition-colors ${on ? "text-white" : "hover:bg-mist"}`}>
                  {on && <motion.span layoutId="skill-bg" className="absolute inset-0 rounded-2xl bg-deep" />}
                  <motion.span className={`relative grid size-10 shrink-0 place-items-center rounded-xl ${on ? "bg-royal" : "bg-mist text-royal"}`} animate={on ? { rotate: [0, -12, 10, 0] } : {}} transition={{ duration: 0.5 }}>
                    <Icon size={20} aria-hidden="true" />
                  </motion.span>
                  <span className="relative">{g.label}</span>
                </button>
              );
            })}
          </div>
          <div className="min-h-[24rem] rounded-[2rem] bg-mist p-5 sm:p-8">
            <p className="font-display text-2xl text-royal">{group.summary}</p>
            <AnimatePresence mode="wait">
              <motion.ul key={id} className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3" initial="off" animate="on" exit={{ opacity: 0 }} variants={{ on: { transition: { staggerChildren: 0.04 } } }}>
                {group.skills.map((s) => (
                  <motion.li key={s.name} variants={{ off: { opacity: 0, y: 14 }, on: { opacity: 1, y: 0 } }}>
                    <div className="lift h-full rounded-2xl bg-white p-4">
                      <p className="font-bold">{s.name}</p>
                      <p className="text-sm text-deep/70">{s.note}</p>
                    </div>
                  </motion.li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
