import { FiLayers, FiShield, FiUsers } from "react-icons/fi";
import { LuRocket } from "react-icons/lu";
import { domains, pillars, profile } from "../_data/resume";
import Reveal from "./Reveal";

const icons = {
  layers: FiLayers,
  users: FiUsers,
  rocket: LuRocket,
  shield: FiShield,
} as const;

export default function About() {
  return (
    <section id="about" className="section">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal>
          <p className="eyebrow">About</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Hands-on engineer. People-first lead.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-slate-400 sm:text-lg">{profile.summary}</p>
          <div className="mt-8">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Industries</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {domains.map((d) => (
                <li key={d} className="chip">
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="mb-5 text-sm font-medium text-slate-400">What I bring to a team</p>
          </Reveal>
          <ul className="grid gap-4 sm:grid-cols-2">
            {pillars.map((p, i) => {
              const Icon = icons[p.icon];
              return (
                <Reveal as="li" key={p.title} delay={i * 0.06} className="card h-full p-6 transition hover:border-accent/30">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent">
                      <Icon size={18} aria-hidden />
                    </span>
                    <h3 className="mt-4 font-medium text-white">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{p.body}</p>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
