import { certifications } from "@/data/certifications";
import Reveal from "./Reveal";

export default function Certifications({ icon, linkIcon }: { icon: React.ReactNode; linkIcon: React.ReactNode }) {
  return (
    <>
      <h3 className="mt-14 text-3xl">Certifications</h3>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {certifications.map((c, i) => (
          <li key={c.title}>
            <Reveal delay={i * 0.06} className="h-full">
              <article className="lift flex h-full flex-col rounded-t-[3rem] rounded-b-3xl bg-white p-5 text-center">
                <span className="mx-auto grid size-12 place-items-center rounded-full bg-blush text-royal">{icon}</span>
                <h4 className="mt-4 font-display text-lg leading-tight">{c.title}</h4>
                <p className="mt-2 text-sm text-deep/70">{[c.issuer, c.year].filter(Boolean).join(", ")}</p>
                {c.url && <a href={c.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center justify-center gap-1 text-sm font-semibold text-royal">Verify {linkIcon}</a>}
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </>
  );
}
