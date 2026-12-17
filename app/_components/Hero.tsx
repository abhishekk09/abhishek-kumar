import Image from "next/image";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiArrowRight, FiDownload, FiMapPin } from "react-icons/fi";
import { experience, profile, stats } from "../_data/resume";
import Reveal from "./Reveal";

export default function Hero() {
  const current = experience[0];
  return (
    <section id="top" className="relative overflow-hidden">
      {/* backdrop */}
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-accent/[0.08] blur-3xl"
      />

      <div className="relative mx-auto grid max-w-page items-center gap-12 px-5 pb-16 pt-32 sm:px-8 md:pt-40 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
        <div>
          {profile.openToRoles ? (
            <Reveal>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/[0.07] px-3.5 py-1.5 text-xs font-medium text-emerald-300 transition hover:border-emerald-400/50"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {profile.openToRolesText}
              </a>
            </Reveal>
          ) : null}

          <Reveal delay={0.05}>
            <h1 className="mt-6 text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
              {profile.name}
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-xl font-medium text-accent sm:text-2xl">{profile.role}</p>
            <p className="mt-1 font-mono text-sm text-slate-400">{profile.stack}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">{profile.headline}</p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={profile.resumePdf} download className="btn-primary">
                <FiDownload aria-hidden /> Download resume
              </a>
              <a href="#contact" className="btn-ghost">
                Get in touch <FiArrowRight aria-hidden />
              </a>
              <div className="ml-1 flex items-center gap-1">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid h-10 w-10 place-items-center rounded-full text-slate-400 transition hover:bg-white/5 hover:text-white"
                  aria-label="LinkedIn profile"
                >
                  <FaLinkedin size={20} />
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid h-10 w-10 place-items-center rounded-full text-slate-400 transition hover:bg-white/5 hover:text-white"
                  aria-label="GitHub profile"
                >
                  <FaGithub size={20} />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.25}>
            <dl className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm">
              <div className="flex items-center gap-2">
                <dt className="sr-only">Location</dt>
                <FiMapPin className="text-accent" aria-hidden />
                <dd className="text-slate-300">{profile.location}</dd>
              </div>
              <div className="flex items-center gap-2">
                <dt className="text-slate-500">Currently</dt>
                <dd className="text-slate-300">
                  {current.title} at <span className="text-white">{current.company}</span>
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="mx-auto w-full max-w-[18rem] sm:max-w-sm lg:max-w-none">
          <div className="relative">
            <div
              aria-hidden
              className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-accent/40 via-accent/5 to-transparent opacity-70 blur-xl"
            />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-ink-800">
              <Image
                src={profile.headshot}
                alt={`Portrait of ${profile.name}`}
                width={720}
                height={884}
                priority
                sizes="(min-width: 1024px) 380px, 90vw"
                className="h-auto w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/95 via-ink-950/60 to-transparent p-5 pt-16">
                <p className="text-sm font-medium text-white">Building at {current.company}</p>
                <p className="text-xs text-slate-400">{current.companyNote}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* stats */}
      <div className="relative mx-auto max-w-page px-5 pb-8 sm:px-8">
        <Reveal>
          <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07] md:grid-cols-4 [&>*]:bg-ink-900 gap-px">
            {stats.map((s) => (
              <div key={s.label} className="p-6 sm:p-8">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block text-4xl font-semibold tracking-tight text-white sm:text-5xl">{s.value}</span>
                  <span className="mt-2 block text-sm text-slate-400">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
