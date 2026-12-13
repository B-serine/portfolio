/* eslint-disable @next/next/no-img-element */
import { aboutCards, domains, profile } from "@/data/profile";
import Butterfly from "./Butterfly";
import Reveal from "./Reveal";

function Portrait() {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[50%_50%_2.5rem_2.5rem/40%_40%_2.5rem_2.5rem] bg-gradient-to-b from-deep via-royal to-pink">
        {profile.portrait ? (
          <img src={profile.portrait} alt={`Portrait of ${profile.name}`} className="h-full w-full object-cover" />
        ) : (
          <svg viewBox="0 0 320 400" className="h-full w-full" aria-hidden="true">
            <g stroke="#F9D7EC" strokeOpacity=".35" fill="none">
              <path d="M40 90L95 55L160 85L225 50L285 100M95 55L75 140M225 50L250 150M75 140L40 90M250 150L285 100M75 140L50 230M250 150L272 240" />
            </g>
            {[[40, 90], [95, 55], [160, 85], [225, 50], [285, 100], [75, 140], [250, 150], [50, 230], [272, 240]].map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="#F9D7EC" />
            ))}
            <text x="160" y="262" textAnchor="middle" fontSize="118" fill="#fff" style={{ fontFamily: "var(--font-display)" }}>SB</text>
          </svg>
        )}
      </div>
      <Butterfly className="drift absolute -top-2 -right-3 w-24" />
      <span className="drift absolute top-1/2 -left-3 rounded-full bg-white px-4 py-2 text-sm font-semibold shadow-xl [animation-delay:-3s]">Computer vision</span>
      <span className="drift absolute -right-2 bottom-12 rounded-full bg-white px-4 py-2 text-sm font-semibold shadow-xl [animation-delay:-6s]">GeoAI</span>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="section overflow-x-clip">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[2fr_3fr]">
        <Reveal><Portrait /></Reveal>
        <div>
          <Reveal>
            <h2 className="h2">About me</h2>
            {profile.about.map((p) => (
              <p key={p} className="mt-5 max-w-xl text-lg leading-relaxed text-deep/80">{p}</p>
            ))}
          </Reveal>
          <Reveal>
            <blockquote className="mt-8 border-l-4 border-pink pl-5 font-display text-[clamp(1.5rem,3vw,2rem)] leading-snug text-royal">
              “{profile.statement}”
            </blockquote>
          </Reveal>
        </div>
      </div>
      <div className="wrap mt-16 grid gap-4 md:grid-cols-3">
        {aboutCards.map((card, i) => (
          <Reveal key={card.title} delay={i * 0.1}>
            <div className="lift h-full rounded-3xl bg-white p-6">
              <h3 className="text-xl">{card.title}</h3>
              <p className="mt-2 text-deep/75">{card.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className="wrap mt-8">
        <ul aria-label="Technical domains" className="flex flex-wrap justify-center gap-2">
          {domains.map((d) => (
            <li key={d} className="rounded-full border border-royal/25 px-4 py-2 text-sm font-medium">{d}</li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
