import { Award, ExternalLink } from "lucide-react";
import { education } from "@/data/certifications";
import Certifications from "./Certifications";
import Reveal from "./Reveal";

export default function Education() {
  const e = education;
  return (
    <section id="education" className="section">
      <div className="wrap">
        <Reveal><h2 className="h2">Education & certifications</h2></Reveal>
        <Reveal className="mt-10">
          <article className="dark-zone rounded-[2rem] bg-deep p-6 text-white sm:p-10">
            <p className="font-semibold text-pink">{e.start}–{e.end}</p>
            <h3 className="mt-2 text-3xl">{e.school}: {e.field}</h3>
            <p className="mt-1 text-blush/80">{e.schoolFull}</p>
            <ol aria-label={`Currently in year ${e.currentYear} of ${e.totalYears}`} className="mt-8 grid grid-cols-5 gap-2">
              {Array.from({ length: e.totalYears }, (_, i) => i + 1).map((y) => (
                <li key={y}>
                  <div className={`h-2 rounded-full ${y < e.currentYear ? "bg-lavender" : y === e.currentYear ? "bg-pink shadow-[0_0_18px_var(--color-pink)]" : "bg-white/15"}`} />
                  <p className={`mt-2 text-sm ${y === e.currentYear ? "font-bold text-pink" : "text-blush/70"}`}>Year {y}{y === e.currentYear && <span className="block">Now</span>}</p>
                </li>
              ))}
            </ol>
            <ul aria-label="Relevant academic areas" className="mt-8 flex flex-wrap gap-2">
              {e.courses.map((c) => <li key={c} className="tag">{c}</li>)}
            </ul>
          </article>
        </Reveal>
        <Certifications icon={<Award aria-hidden="true" />} linkIcon={<ExternalLink size={14} aria-hidden="true" />} />
      </div>
    </section>
  );
}
