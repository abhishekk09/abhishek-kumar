import { FiCheck, FiUsers } from "react-icons/fi";
import { caseStudies } from "../_data/resume";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Impact() {
  return (
    <section id="work" className="border-y border-white/[0.05] bg-ink-900/40">
      <div className="section">
        <SectionHeading
          eyebrow="Selected impact"
          title="Three products, three kinds of scale"
          intro="From a 0 → 1 trading platform to a consumer gaming app: what I was asked to solve, and what changed."
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {caseStudies.map((c, i) => (
            <Reveal
              as="article"
              key={c.company}
              delay={i * 0.08}
              className="card group flex flex-col p-7 transition hover:-translate-y-1 hover:border-accent/30"
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl font-semibold tracking-tight text-white">{c.company}</span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-accent">{c.tag}</span>
              </div>
              <h3 className="mt-5 text-lg font-medium leading-snug text-white">{c.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{c.problem}</p>
              <ul className="mt-6 space-y-2.5 border-t border-white/[0.06] pt-6">
                {c.outcome.map((o) => (
                  <li key={o} className="flex gap-3 text-sm text-slate-200">
                    <FiCheck className="mt-0.5 shrink-0 text-accent" aria-hidden />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-auto flex items-center gap-2 pt-6 text-xs text-slate-500">
                <FiUsers aria-hidden /> {c.team}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
