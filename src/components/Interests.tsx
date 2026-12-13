import { Camera, Clapperboard, PenTool, Plane, ShieldCheck } from "lucide-react";
import { interests, languages } from "@/data/profile";
import Reveal from "./Reveal";

const icons = { shield: ShieldCheck, video: Clapperboard, camera: Camera, design: PenTool, travel: Plane };

export default function Interests() {
  return (
    <section id="interests" className="section bg-blush/60">
      <div className="wrap grid gap-14 lg:grid-cols-2">
        <Reveal>
          <h2 className="h2">Languages</h2>
          <ul className="mt-8 grid grid-cols-2 gap-4">
            {languages.map((l) => (
              <li key={l.name} className="lift rounded-3xl bg-white p-5">
                <p lang={l.lang} className="font-display text-3xl text-royal">{l.greeting}</p>
                <p className="mt-3 font-bold">{l.name}</p>
                <p className="text-sm">{l.level}</p>
                <div aria-hidden="true" className="mt-3 flex gap-1">
                  {[1, 2, 3, 4].map((n) => <span key={n} className={`h-1.5 flex-1 rounded-full ${n <= l.step ? "bg-royal" : "bg-lavender/30"}`} />)}
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="h2">Beyond the code</h2>
          <ul className="mt-8 space-y-3">
            {interests.map((it) => {
              const Icon = icons[it.icon];
              return (
                <li key={it.name} className="group flex items-center gap-4 rounded-full bg-white/80 p-3 pr-6 transition-transform hover:translate-x-2">
                  <span className="grid size-14 shrink-0 place-items-center rounded-full bg-deep text-pink transition-transform duration-500 group-hover:rotate-[360deg]"><Icon aria-hidden="true" /></span>
                  <div>
                    <p className="font-bold">{it.name}</p>
                    <p className="text-sm text-deep/70">{it.note}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
