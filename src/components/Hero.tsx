"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { contactLinks, heroData, portfolio } from "@/data/portfolio";
import { EASE_PREMIUM } from "@/lib/motion";
import { MagneticButton } from "@/components/MagneticButton";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState<string>(
    heroData.typingRoles[0]
  );
  const [isDeleting, setIsDeleting] = useState(false);

  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 600], [0, 70]);
  const parallaxOpacity = useTransform(scrollY, [0, 480], [1, 0.2]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayedText(heroData.typingRoles[0]);
      return;
    }

    const currentRole = heroData.typingRoles[roleIndex];
    const typingSpeed = isDeleting ? 42 : 78;
    const pauseBeforeDelete = 1700;

    const timer = window.setTimeout(() => {
      if (!isDeleting && displayedText === currentRole) {
        window.setTimeout(() => setIsDeleting(true), pauseBeforeDelete);
        return;
      }

      if (isDeleting && displayedText === "") {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % heroData.typingRoles.length);
        return;
      }

      const nextLength = isDeleting
        ? displayedText.length - 1
        : displayedText.length + 1;
      setDisplayedText(currentRole.slice(0, nextLength));
    }, typingSpeed);

    return () => window.clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex, prefersReducedMotion]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="home"
      aria-label="Hero introduction"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden pb-16 pt-24 sm:pb-24 sm:pt-32"
    >
      {/* Subtle ambient top-right hero spotlight */}
      <motion.div
        aria-hidden="true"
        style={
          prefersReducedMotion
            ? undefined
            : { y: parallaxY, opacity: parallaxOpacity }
        }
        className="pointer-events-none absolute inset-0 mx-auto max-w-6xl"
      >
        <div className="absolute right-8 top-24 h-72 w-72 rounded-full bg-teal-400/15 blur-[110px]" />
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="w-full min-w-0 max-w-4xl">
          {/* Status / Location pill */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_PREMIUM }}
            className="mb-5 flex flex-wrap items-center gap-2 sm:mb-7 sm:gap-3"
          >
            <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-teal-600/20 bg-teal-50 px-3 py-1.5 text-[11px] font-medium leading-snug text-teal-800 shadow-sm sm:px-3.5 sm:text-xs">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-600" />
              </span>
              <span className="truncate sm:whitespace-normal">{heroData.badge}</span>
            </span>

            <a
              href={contactLinks.companyHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${portfolio.company.name}`}
              className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-indigo-600/20 bg-indigo-50 px-3 py-1.5 text-[11px] font-semibold text-indigo-800 shadow-sm transition-all hover:border-teal-600/40 hover:bg-teal-50 hover:text-teal-800 sm:px-3.5 sm:text-xs"
            >
              <Globe className="h-3.5 w-3.5 shrink-0 text-indigo-600" aria-hidden="true" />
              <span className="truncate">
                {portfolio.company.role} · {portfolio.company.name}
              </span>
              <ArrowUpRight className="h-3 w-3 shrink-0 opacity-80" aria-hidden="true" />
            </a>

            <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-slate-900/[0.08] bg-white/85 px-3 py-1.5 text-[11px] text-slate-600 shadow-sm sm:text-xs">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-indigo-600" aria-hidden="true" />
              <span className="truncate">{portfolio.location}</span>
            </span>
          </motion.div>

          {/* Stylish Bold Name Display */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE_PREMIUM }}
            className="mb-4 sm:mb-5"
          >
            <h1 className="font-brand break-words text-[2.35rem] font-extrabold uppercase leading-[0.95] tracking-[0.02em] min-[375px]:text-[2.7rem] min-[420px]:text-5xl sm:text-7xl sm:tracking-[0.04em] lg:text-[5.5rem]">
              <span className="bg-gradient-to-b from-slate-950 via-slate-800 to-slate-700 bg-clip-text text-transparent">
                SHIV
              </span>{" "}
              <span className="bg-gradient-to-r from-teal-600 via-emerald-500 to-indigo-600 bg-clip-text text-transparent">
                RAJ
              </span>
            </h1>

            <div className="mt-3 flex flex-col items-start gap-2 sm:mt-4 sm:flex-row sm:items-center sm:gap-3">
              <span
                aria-hidden="true"
                className="h-[2.5px] w-10 shrink-0 rounded-full bg-gradient-to-r from-teal-600 to-indigo-600 sm:w-12"
              />
              <p className="text-xs font-medium leading-relaxed tracking-wide text-slate-600 sm:text-base">
                {heroData.rolesLine}
              </p>
            </div>
          </motion.div>

          {/* Main Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: EASE_PREMIUM }}
            className="font-display max-w-3xl text-lg font-semibold tracking-tight text-slate-800 sm:text-2xl lg:text-[1.85rem] lg:leading-[1.3]"
          >
            Building{" "}
            <span className="bg-gradient-to-r from-teal-700 via-teal-600 to-indigo-700 bg-clip-text text-transparent">
              Intelligent Digital Experiences
            </span>{" "}
            with Code, AI &amp; Creativity.
          </motion.h2>

          {/* Animated Typing Transition */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: EASE_PREMIUM }}
            className="mt-5 flex flex-wrap items-center gap-2 font-mono text-xs sm:mt-6 sm:gap-2.5 sm:text-base"
          >
            <span className="inline-flex items-center gap-1.5 text-slate-600">
              <Sparkles className="h-3.5 w-3.5 text-indigo-600 sm:h-4 sm:w-4" aria-hidden="true" />
              Currently focused as:
            </span>
            <span
              aria-live="polite"
              className="inline-flex min-w-0 max-w-full items-center rounded-lg border border-teal-600/20 bg-white/90 px-2.5 py-1 text-teal-700 shadow-sm sm:min-w-[185px] sm:px-3"
            >
              <span className="truncate">{displayedText}</span>
              <span
                aria-hidden="true"
                className="ml-1 inline-block h-3.5 w-[2px] shrink-0 animate-pulse bg-teal-600 sm:h-4"
              />
            </span>
          </motion.div>

          {/* Supporting Text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32, ease: EASE_PREMIUM }}
            className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:mt-6 sm:text-lg"
          >
            {heroData.supportingText}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.4, ease: EASE_PREMIUM }}
            className="mt-7 grid w-full grid-cols-2 gap-2.5 sm:mt-9 sm:flex sm:flex-wrap sm:items-center sm:gap-4"
          >
            <MagneticButton className="w-full sm:w-auto">
              <button
                type="button"
                onClick={() => scrollToSection("projects")}
                className="group inline-flex min-h-[46px] w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-teal-600 via-teal-500 to-indigo-600 px-3 py-3 text-xs font-semibold text-white shadow-[0_10px_25px_-6px_rgba(13,148,136,0.4)] transition-all hover:brightness-105 focus-visible:outline-teal-600 sm:w-auto sm:gap-2 sm:px-6 sm:py-3.5 sm:text-sm"
              >
                <span className="truncate">{heroData.ctaPrimary}</span>
                <ArrowDownRight
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </MagneticButton>

            <MagneticButton className="w-full sm:w-auto">
              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-slate-900/[0.12] bg-white/90 px-3 py-3 text-xs font-semibold text-slate-800 shadow-sm backdrop-blur-md transition-all hover:border-teal-600/40 hover:bg-teal-50/70 hover:text-teal-800 sm:w-auto sm:px-6 sm:py-3.5 sm:text-sm"
              >
                <span className="truncate">{heroData.ctaSecondary}</span>
              </button>
            </MagneticButton>
          </motion.div>

          {/* Social & Direct Contact Icons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.48, ease: EASE_PREMIUM }}
            className="mt-8 sm:mt-10"
          >
            <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-widest text-slate-500 sm:hidden">
              Connect
            </p>
            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <span className="mr-1 hidden text-xs font-semibold uppercase tracking-widest text-slate-500 sm:inline">
                Connect
              </span>

              <a
                href={contactLinks.companyHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${portfolio.company.role} of ${portfolio.company.name}`}
                className="inline-flex min-h-[40px] min-w-0 items-center justify-center gap-2 overflow-hidden rounded-xl border border-indigo-600/20 bg-indigo-50/90 px-3 py-2 text-xs font-semibold text-indigo-800 shadow-sm transition-all hover:-translate-y-0.5 hover:border-teal-600/40 hover:text-teal-800 sm:justify-start sm:px-3.5"
              >
                <Globe className="h-4 w-4 shrink-0 text-indigo-600" aria-hidden="true" />
                <span className="truncate">{portfolio.company.name}</span>
              </a>

              <a
                href={contactLinks.githubHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile of Shiv Raj"
                className="inline-flex min-h-[40px] min-w-0 items-center justify-center gap-2 rounded-xl border border-slate-900/[0.09] bg-white/90 px-3 py-2 text-xs font-medium text-slate-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-teal-600/40 hover:text-teal-700 sm:justify-start sm:px-3.5"
              >
                <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={contactLinks.linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile of Shiv Raj"
                className="inline-flex min-h-[40px] min-w-0 items-center justify-center gap-2 rounded-xl border border-slate-900/[0.09] bg-white/90 px-3 py-2 text-xs font-medium text-slate-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-teal-600/40 hover:text-teal-700 sm:justify-start sm:px-3.5"
              >
                <Linkedin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={contactLinks.emailHref}
                aria-label={`Email ${portfolio.name}`}
                className="inline-flex min-h-[40px] min-w-0 items-center justify-center gap-2 rounded-xl border border-slate-900/[0.09] bg-white/90 px-3 py-2 text-xs font-medium text-slate-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-indigo-600/40 hover:text-indigo-700 sm:justify-start sm:px-3.5"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Email</span>
              </a>

              <a
                href={contactLinks.phoneHref}
                aria-label={`Call ${portfolio.name}`}
                className="col-span-2 inline-flex min-h-[40px] min-w-0 items-center justify-center gap-2 rounded-xl border border-slate-900/[0.09] bg-white/90 px-3 py-2 text-xs font-medium text-slate-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-indigo-600/40 hover:text-indigo-700 sm:col-span-1 sm:justify-start sm:px-3.5"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{portfolio.phone}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
