"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Github,
  ExternalLink,
  CheckCircle2,
  Cpu,
  AlertCircle,
  Lightbulb,
  Layers,
} from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { ProjectVisual } from "@/components/ProjectVisuals";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[90] flex items-end justify-center p-0 sm:items-center sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 20 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel relative z-10 max-h-[92dvh] w-full max-w-3xl overflow-y-auto rounded-t-2xl border border-white/[0.1] bg-[#0b0f18] shadow-2xl sm:max-h-[90vh] sm:rounded-2xl"
          >
            {/* Mobile drag pill indicator */}
            <div className="sticky top-0 z-10 flex justify-center bg-[#0b0f18] pb-1 pt-3 sm:hidden" aria-hidden="true">
              <div className="h-1.5 w-10 rounded-full bg-white/20" />
            </div>

            <div className="p-4 sm:p-8">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-semibold tracking-[0.2em] text-teal-300">
                    PROJECT {project.number}
                  </span>
                  <span className="rounded-full border border-white/[0.08] bg-white/[0.04] px-2.5 py-0.5 text-xs text-slate-400">
                    {project.category}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="font-display text-xl font-bold text-slate-50 sm:text-2xl"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-slate-400 transition-colors hover:border-teal-400/50 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Interactive Visual */}
            <div className="my-6">
              <ProjectVisual type={project.visualType} isHovered />
            </div>

            {/* Problem & Solution */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/[0.08] bg-[#080b12]/80 p-4">
                <h4 className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-rose-300">
                  <AlertCircle className="h-4 w-4" aria-hidden="true" />
                  Problem
                </h4>
                <p className="text-sm leading-relaxed text-slate-300">
                  {project.problem}
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#080b12]/80 p-4">
                <h4 className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                  <Lightbulb className="h-4 w-4" aria-hidden="true" />
                  Solution
                </h4>
                <p className="text-sm leading-relaxed text-slate-300">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Key Features */}
            <div className="mt-6">
              <h4 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-300">
                <Layers className="h-4 w-4" aria-hidden="true" />
                Features
              </h4>
              <div className="grid gap-2 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-2 rounded-lg border border-white/[0.07] bg-[#080b12]/65 px-3 py-2 text-sm text-slate-200"
                  >
                    <CheckCircle2
                      className="h-3.5 w-3.5 shrink-0 text-teal-400"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Implementation */}
            <div className="mt-6">
              <h4 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-300">
                <Cpu className="h-4 w-4" aria-hidden="true" />
                Technical Implementation
              </h4>
              <ul className="space-y-2.5">
                {project.technicalImplementation.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl border border-white/[0.07] bg-[#080b12]/60 p-3.5 text-sm leading-relaxed text-slate-300"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technology Stack */}
            <div className="mt-6">
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Technology Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-teal-400/20 bg-teal-400/[0.08] px-3 py-1 font-mono text-xs text-teal-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Project Links */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
              <div className="flex flex-wrap items-center gap-3">
                {project.githubUrl !== "#" && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-300 to-emerald-300 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_6px_20px_-6px_rgba(45,212,191,0.45)] transition-all hover:brightness-105"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>View Source on GitHub</span>
                  </a>
                )}

                {project.liveUrl !== "#" && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-indigo-400/35 bg-indigo-400/15 px-4 py-2.5 text-sm font-semibold text-indigo-200 transition-colors hover:bg-indigo-400/25"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Open Live Demo</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-white/[0.1] px-4 py-2.5 text-xs font-medium text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                Close
              </button>
            </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
