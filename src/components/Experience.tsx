"use client";
/* eslint-disable @next/next/no-img-element */
import { experiences, type Experience as Item } from "@/data/experience";
import Reveal from "./Reveal";

// Original illustrations (not organisation logos).
function Emblem({ theme }: { theme: Item["theme"] }) {
  return theme === "face" ? (
    <svg viewBox="0 0 120 120" className="size-28 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M12 32V12h20M88 12h20v20M108 88v20H88M32 108H12V88" strokeWidth="3" strokeLinecap="round" />
      <path d="M60 22c-20 0-30 15-30 36 0 24 17 42 30 42s30-18 30-42c0-21-10-36-30-36Z" />
      <path d="M30 56l18-6 12 14 12-14 18 6M48 50l-4-22M72 50l4-22M60 64v14M46 84l14-6 14 6-14 7Z" strokeOpacity=".6" />
      {[[48, 50], [72, 50], [60, 64], [60, 78], [46, 84], [74, 84]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="3" fill="currentColor" stroke="none" />)}
    </svg>
  ) : (
    <svg viewBox="0 0 120 120" className="size-28 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="60" cy="60" r="30" />
      <path d="M32 50c14 8 42 8 56 0M32 72c14-8 42-8 56 0M60 30c-16 16-16 44 0 60 16-16 16-44 0-60" strokeOpacity=".55" />
      <ellipse cx="60" cy="60" rx="54" ry="20" transform="rotate(-24 60 60)" strokeDasharray="3 5" />
      <path d="M100 26l10 10M97 37l9-9M94 29l10 10" strokeWidth="4" />
    </svg>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section bg-white">
      <div className="wrap">
        <Reveal>
          <h2 className="h2">Experience</h2>
          <p className="mt-3 max-w-xl text-lg text-deep/75">Two internships: one looking closely at faces, one looking down from orbit.</p>
        </Reveal>
        <ol className="relative mt-12 space-y-8 border-l-2 border-lavender/60 pl-6 sm:pl-10">
          {experiences.map((x) => {
            const orbit = x.theme === "orbit";
            return (
              <li key={x.id} className="relative">
                <span aria-hidden="true" className={`absolute top-8 -left-[33px] size-4 rounded-full border-4 border-white sm:-left-[49px] ${orbit ? "bg-pink" : "bg-royal"}`} />
                <Reveal>
                  <article className={`lift rounded-[2rem] p-6 sm:p-10 ${orbit ? "dark-zone bg-deep text-white" : "bg-mist"}`}>
                    <div className="flex flex-col gap-6 md:flex-row md:justify-between">
                      <div className="max-w-2xl">
                        <p className={`font-semibold ${orbit ? "text-pink" : "text-royal"}`}>{x.period}</p>
                        <h3 className="mt-2 text-3xl">{x.position}</h3>
                        <p className="mt-1 font-medium"><strong>{x.org}</strong>, {x.orgFull}</p>
                        <p className={`mt-5 font-display text-xl ${orbit ? "text-lavender" : "text-royal"}`}>{x.focusLabel}: {x.focus}</p>
                        <p className="mt-2 opacity-85">{x.description}</p>
                      </div>
                      <div className={`order-first md:order-none ${orbit ? "text-lavender" : "text-royal"}`}>
                        {x.logo ? <img src={x.logo} alt={`${x.org} logo`} className="h-20 w-auto" /> : <Emblem theme={x.theme} />}
                      </div>
                    </div>
                    <div className="mt-6 flex flex-wrap items-center gap-2">
                      {x.areas.map((a) => <span key={a} className="tag">{a}</span>)}
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
