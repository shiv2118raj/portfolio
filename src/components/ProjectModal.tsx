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
            className="fixed inset-0 bg-slate-900/45 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 20 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel relative z-10 max-h-[92dvh] w-full max-w-3xl overflow-y-auto rounded-t-2xl border border-slate-900/[0.1] bg-white shadow-2xl sm:max-h-[90vh] sm:rounded-2xl"
          >
            {/* Mobile drag pill indicator */}
            <div className="sticky top-0 z-10 flex justify-center bg-white pb-1 pt-3 sm:hidden" aria-hidden="true">
              <div className="h-1.5 w-10 rounded-full bg-slate-300" />
            </div>

            <div className="p-4 sm:p-8">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-900/[0.08] pb-5">
              <div className="min-w-0">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-semibold tracking-[0.2em] text-teal-700">
                    PROJECT {project.number}
                  </span>
                  <span className="rounded-full border border-slate-900/[0.08] bg-slate-100 px-2.5 py-0.5 text-xs text-slate-600">
                    {project.category}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="font-display text-xl font-bold text-slate-900 sm:text-2xl"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-900/[0.1] bg-slate-50 text-slate-500 transition-colors hover:border-teal-600/40 hover:text-slate-900"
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
              <div className="rounded-xl border border-rose-500/20 bg-rose-50/50 p-4">
                <h4 className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-rose-700">
                  <AlertCircle className="h-4 w-4" aria-hidden="true" />
                  Problem
                </h4>
                <p className="text-sm leading-relaxed text-slate-700">
                  {project.problem}
                </p>
              </div>

              <div className="rounded-xl border border-emerald-500/20 bg-emerald-50/50 p-4">
                <h4 className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                  <Lightbulb className="h-4 w-4" aria-hidden="true" />
                  Solution
                </h4>
                <p className="text-sm leading-relaxed text-slate-700">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Key Features */}
            <div className="mt-6">
              <h4 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-700">
                <Layers className="h-4 w-4" aria-hidden="true" />
                Features
              </h4>
              <div className="grid gap-2 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-2 rounded-lg border border-slate-900/[0.08] bg-slate-50 px-3 py-2 text-sm text-slate-800"
                  >
                    <CheckCircle2
                      className="h-3.5 w-3.5 shrink-0 text-teal-600"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Implementation */}
            <div className="mt-6">
              <h4 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-700">
                <Cpu className="h-4 w-4" aria-hidden="true" />
                Technical Implementation
              </h4>
              <ul className="space-y-2.5">
                {project.technicalImplementation.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-900/[0.08] bg-slate-50/80 p-3.5 text-sm leading-relaxed text-slate-700"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technology Stack */}
            <div className="mt-6">
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Technology Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-teal-600/20 bg-teal-50 px-3 py-1 font-mono text-xs font-medium text-teal-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Project Links */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-900/[0.08] pt-5">
              <div className="flex flex-wrap items-center gap-3">
                {project.githubUrl !== "#" && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:brightness-105"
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
                    className="inline-flex items-center gap-2 rounded-xl border border-indigo-600/25 bg-indigo-50 px-4 py-2.5 text-sm font-semibold text-indigo-800 transition-colors hover:bg-indigo-100"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Open Live Demo</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-900/[0.12] px-4 py-2.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950"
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
