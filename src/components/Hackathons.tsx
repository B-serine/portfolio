"use client";
/* eslint-disable @next/next/no-img-element */
import { ChevronLeft, ChevronRight, Trophy } from "lucide-react";
import { useRef } from "react";
import { events } from "@/data/hackathons";
import Butterfly from "./Butterfly";
import Reveal from "./Reveal";

export default function Hackathons() {
  const track = useRef<HTMLUListElement>(null);
  const slide = (dir: number) => track.current?.scrollBy({ left: dir * 320, behavior: "smooth" });

  return (
    <section id="competitions" className="dark-zone section overflow-hidden bg-deep text-white">
      <div className="wrap">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="h2">Hackathons & competitions</h2>
            <p className="mt-3 max-w-xl text-lg text-blush/80">Where ideas meet a deadline: teamwork, rapid prototyping and problem-solving.</p>
          </div>
          <div className="flex gap-2">
            <button type="button" className="btn btn-line !px-3" aria-label="Previous events" onClick={() => slide(-1)}><ChevronLeft /></button>
            <button type="button" className="btn btn-line !px-3" aria-label="Next events" onClick={() => slide(1)}><ChevronRight /></button>
          </div>
        </Reveal>
        <ul ref={track} tabIndex={0} aria-label="Events" className="hide-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pt-2 pb-4">
          {events.map((e, i) => {
            const won = e.achievementVerified && e.achievement;
            const details = [["Role", e.role], ["Project", e.project]].filter(([, v]) => v);
            return (
              <li key={e.id} className="w-[min(78vw,18rem)] shrink-0 snap-start">
                <article className="glass lift flex h-full flex-col overflow-hidden rounded-3xl">
                  <div className="relative grid h-40 place-items-center overflow-hidden" style={{ background: `linear-gradient(${130 + i * 40}deg, #6C43B8, ${i % 2 ? "#B99AFF" : "#F2A6D5"})` }}>
                    {e.photos[0] ? (
                      <img src={e.photos[0]} alt={`${e.name} event`} className="h-full w-full object-cover" />
                    ) : (
                      <Butterfly className="w-24 transition-transform duration-500 [article:hover_&]:scale-125" style={{ rotate: `${(i - 2) * 9}deg` }} />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-5">
                    <h3 className="text-2xl">{e.name}</h3>
                    <p className="text-sm text-lavender">{[e.category || "Technology event", e.year].filter(Boolean).join(", ")}</p>
                    {won && <p className="inline-flex items-center gap-2 font-semibold text-pink"><Trophy size={16} aria-hidden="true" />{e.achievement}</p>}
                    {details.length > 0 && (
                      <dl className="text-sm">
                        {details.map(([k, v]) => <div key={k} className="flex gap-2"><dt className="opacity-60">{k}</dt><dd>{v}</dd></div>)}
                      </dl>
                    )}
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
