"use client";

import Image from "next/image";
import { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiCheck, FiCopy, FiDownload, FiMail, FiPhone } from "react-icons/fi";
import { profile } from "../_data/resume";
import Reveal from "./Reveal";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent("Opportunity for Abhishek Kumar")}`;

  return (
    <section id="contact" className="section">
      <Reveal className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-900 p-8 sm:p-12 lg:p-16">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent/10 blur-3xl"
        />
        <div className="relative grid gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
          <div>
            <p className="eyebrow">Contact</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Hiring a Tech Lead or Engineering Manager?
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
              I&apos;m happy to talk about leadership roles in mobile and web product engineering. The fastest way to
              reach me is email or LinkedIn.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href={mailto} className="btn-primary">
                <FiMail aria-hidden /> Email me
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <FaLinkedin aria-hidden /> Connect on LinkedIn
              </a>
              <a href={profile.resumePdf} download className="btn-ghost">
                <FiDownload aria-hidden /> Resume (PDF)
              </a>
            </div>

            <ul className="mt-10 grid gap-3 text-sm sm:grid-cols-2">
              <li className="card flex items-center justify-between gap-3 px-4 py-3 sm:col-span-2">
                <span className="flex min-w-0 items-center gap-3">
                  <FiMail className="shrink-0 text-accent" aria-hidden />
                  <a href={mailto} className="truncate text-slate-200 hover:text-white">
                    {profile.email}
                  </a>
                </span>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-slate-400 transition hover:bg-white/5 hover:text-white"
                  aria-label={copied ? "Email copied" : "Copy email address"}
                >
                  {copied ? <FiCheck className="text-emerald-400" /> : <FiCopy />}
                </button>
              </li>
              <li className="card flex items-center gap-3 px-4 py-3">
                <FiPhone className="shrink-0 text-accent" aria-hidden />
                <a href={profile.phoneHref} className="text-slate-200 hover:text-white">
                  {profile.phone}
                </a>
              </li>
              <li className="card flex items-center gap-3 px-4 py-3">
                <FaLinkedin className="shrink-0 text-accent" aria-hidden />
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="truncate text-slate-200 hover:text-white">
                  {profile.linkedinLabel}
                </a>
              </li>
              <li className="card flex items-center gap-3 px-4 py-3">
                <FaGithub className="shrink-0 text-accent" aria-hidden />
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="truncate text-slate-200 hover:text-white">
                  github.com/abhishekk09
                </a>
              </li>
            </ul>
          </div>

          <div className="mx-auto hidden w-full max-w-[15rem] text-center lg:block">
            <div className="rounded-2xl bg-white p-4 shadow-2xl shadow-black/40">
              <Image src="/qr-portfolio.svg" alt="QR code linking to this portfolio" width={208} height={208} className="h-auto w-full" unoptimized />
            </div>
            <p className="mt-4 text-xs text-slate-500">Scan to open this portfolio on your phone</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
