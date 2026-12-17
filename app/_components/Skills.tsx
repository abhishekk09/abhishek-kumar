import { FiBookOpen } from "react-icons/fi";
import { education, skills } from "../_data/resume";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="border-y border-white/[0.05] bg-ink-900/40">
      <div className="section">
        <SectionHeading
          eyebrow="Toolkit"
          title="Skills & technologies"
          intro="Deepest in React Native and the React ecosystem, comfortable across the backend and cloud, and accountable for the team around the code."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((g, i) => (
            <Reveal key={g.group} delay={i * 0.06} className="card p-7">
              <h3 className="text-sm font-medium uppercase tracking-wider text-slate-500">{g.group}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li
                    key={s}
                    className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-sm text-slate-200 transition hover:border-accent/40 hover:text-white"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal className="card mt-5 flex flex-col gap-4 p-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
              <FiBookOpen size={18} aria-hidden />
            </span>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Education</p>
              <p className="mt-1 font-medium text-white">
                {education.degree} · {education.school}
              </p>
              <p className="text-sm text-slate-400">{education.location}</p>
            </div>
          </div>
          <p className="font-mono text-xs text-slate-500">{education.period}</p>
        </Reveal>
      </div>
    </section>
  );
}
