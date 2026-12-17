import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiArrowUp, FiMail } from "react-icons/fi";
import { profile } from "../_data/resume";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.05]">
      <div className="mx-auto flex max-w-page flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-slate-500 sm:flex-row sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </p>
        <div className="flex items-center gap-1">
          <a href={`mailto:${profile.email}`} aria-label="Email" className="grid h-9 w-9 place-items-center rounded-full hover:bg-white/5 hover:text-white">
            <FiMail />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-9 w-9 place-items-center rounded-full hover:bg-white/5 hover:text-white">
            <FaLinkedin />
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-9 w-9 place-items-center rounded-full hover:bg-white/5 hover:text-white">
            <FaGithub />
          </a>
          <a href="#top" className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 hover:border-white/25 hover:text-white">
            <FiArrowUp aria-hidden /> Top
          </a>
        </div>
      </div>
    </footer>
  );
}
