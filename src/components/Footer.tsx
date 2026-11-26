import { Github, Globe, Linkedin, Mail } from "lucide-react";
import { contactLinks, footerData, portfolio } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#05070c]/90 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div>
          <p className="font-brand text-base font-extrabold tracking-[0.16em] text-white">
            SHIV{" "}
            <span className="bg-gradient-to-r from-teal-300 to-indigo-300 bg-clip-text text-transparent">
              RAJ
            </span>
          </p>
          <p className="mt-1.5 text-sm text-slate-400">
            &ldquo;{footerData.quote}&rdquo;
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={contactLinks.companyHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="werbAi.com"
            title="werbAi.com"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#0f131c]/80 text-slate-300 transition-colors hover:border-teal-400/40 hover:text-teal-300"
          >
            <Globe className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={contactLinks.githubHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#0f131c]/80 text-slate-300 transition-colors hover:border-teal-400/40 hover:text-teal-300"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={contactLinks.linkedinHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#0f131c]/80 text-slate-300 transition-colors hover:border-teal-400/40 hover:text-teal-300"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={contactLinks.emailHref}
            aria-label="Email"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#0f131c]/80 text-slate-300 transition-colors hover:border-indigo-400/40 hover:text-indigo-300"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <p className="text-xs text-slate-500">
          © {footerData.copyrightYear} {portfolio.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
