import { Github, Globe, Linkedin, Mail } from "lucide-react";
import { contactLinks, footerData, portfolio } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="w-full border-t border-slate-900/[0.08] bg-white/80 py-10 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div>
          <p className="font-brand text-base font-extrabold tracking-[0.16em] text-slate-900">
            SHIV{" "}
            <span className="bg-gradient-to-r from-teal-600 to-indigo-600 bg-clip-text text-transparent">
              RAJ
            </span>
          </p>
          <p className="mt-1.5 text-sm text-slate-600">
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
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-900/[0.08] bg-white text-slate-600 shadow-sm transition-colors hover:border-teal-600/40 hover:text-teal-700"
          >
            <Globe className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={contactLinks.githubHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-900/[0.08] bg-white text-slate-600 shadow-sm transition-colors hover:border-teal-600/40 hover:text-teal-700"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={contactLinks.linkedinHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-900/[0.08] bg-white text-slate-600 shadow-sm transition-colors hover:border-teal-600/40 hover:text-teal-700"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={contactLinks.emailHref}
            aria-label="Email"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-900/[0.08] bg-white text-slate-600 shadow-sm transition-colors hover:border-indigo-600/40 hover:text-indigo-700"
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
