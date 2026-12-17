import { experience } from "../_data/resume";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <SectionHeading
        eyebrow="Experience"
        title="10 years, from developer to engineering manager"
        intro="A steady path through product companies and startups, each step adding more ownership: of features, then architecture, then teams."
      />

      <ol className="relative border-l border-white/10 md:ml-[11rem]">
        {experience.map((r, i) => (
          <Reveal as="li" key={`${r.company}-${r.period}`} delay={Math.min(i, 3) * 0.05} className="relative pb-12 pl-8 last:pb-0 md:pl-10">
            {/* dot */}
            <span
              aria-hidden
              className={`absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 ${
                r.current ? "border-accent bg-accent shadow-[0_0_0_4px_rgba(240,180,90,0.15)]" : "border-ink-600 bg-ink-950"
              }`}
            />
            {/* period (left column on desktop) */}
            <p className="mb-2 font-mono text-xs text-slate-500 md:absolute md:-left-[11rem] md:top-1 md:mb-0 md:w-36 md:text-right">
              {r.period}
            </p>

            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3 className="text-lg font-semibold text-white">{r.title}</h3>
              {r.current ? (
                <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[11px] font-medium text-accent">Current</span>
              ) : null}
            </div>
            <p className="mt-1 text-sm text-slate-400">
              <span className="font-medium text-slate-200">{r.company}</span>
              {r.companyNote ? <span> · {r.companyNote}</span> : null}
              {r.location ? <span> · {r.location}</span> : null}
            </p>

            <ul className="mt-4 space-y-2">
              {r.highlights.map((h) => (
                <li key={h} className="relative pl-4 text-sm leading-relaxed text-slate-400 before:absolute before:left-0 before:top-[0.6em] before:h-1 before:w-1 before:rounded-full before:bg-slate-600">
                  {h}
                </li>
              ))}
            </ul>

            <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
              {r.tech.map((t) => (
                <li key={t} className="rounded-md bg-white/[0.04] px-2 py-1 font-mono text-[11px] text-slate-400">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
