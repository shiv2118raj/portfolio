"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github, Eye } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { fadeInUp } from "@/lib/motion";
import { ProjectVisual } from "@/components/ProjectVisuals";

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const hasGithubUrl = project.githubUrl !== "#";
  const hasLiveUrl = project.liveUrl !== "#";

  const handlePlaceholderLink = (
    event: React.MouseEvent<HTMLAnchorElement>,
    isReady: boolean
  ) => {
    if (!isReady) {
      event.preventDefault();
      onSelect(project);
    }
  };

  return (
    <motion.article
      variants={fadeInUp}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="group glass-panel glass-panel-hover relative flex h-full w-full min-w-0 flex-col overflow-hidden rounded-2xl p-4 sm:p-6"
    >
      {/* Subtle top-edge highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-500/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Header row: Project Number & Category */}
      <div className="mb-3.5 flex items-center justify-between gap-2 sm:mb-4">
        <span className="shrink-0 font-mono text-xs font-semibold tracking-[0.2em] text-teal-700">
          PROJECT {project.number}
        </span>
        <span className="truncate rounded-full border border-slate-900/[0.08] bg-slate-100 px-2.5 py-1 text-[10px] font-medium text-slate-600 sm:text-[11px]">
          {project.category}
        </span>
      </div>

      {/* Interactive Visual Preview */}
      <div className="mb-4 overflow-hidden rounded-xl transition-transform duration-300 group-hover:scale-[1.01] sm:mb-5">
        <ProjectVisual type={project.visualType} isHovered={isHovered} />
      </div>

      {/* Title & Short Description */}
      <div className="min-w-0 flex-1">
        <h3 className="font-display text-base font-bold tracking-tight text-slate-900 transition-colors group-hover:text-teal-700 sm:text-xl">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:mt-2.5">
          {project.description}
        </p>
      </div>

      {/* Technology Badges */}
      <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-5">
        {project.technologies.map((tech, idx) => (
          <motion.span
            key={tech}
            animate={isHovered ? { y: -2 } : { y: 0 }}
            transition={{ duration: 0.2, delay: idx * 0.025 }}
            className="rounded-lg border border-slate-900/[0.08] bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 transition-colors group-hover:border-teal-600/25 group-hover:bg-teal-50/70 group-hover:text-teal-800"
          >
            {tech}
          </motion.span>
        ))}
      </div>

      {/* Card Actions */}
      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-900/[0.08] pt-4 sm:mt-6">
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-teal-600 to-indigo-600 px-3 py-2.5 text-xs font-semibold text-white shadow-sm transition-all hover:brightness-105"
        >
          <Eye className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>View Details</span>
          <ArrowUpRight
            className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </button>

        <a
          href={project.githubUrl}
          target={hasGithubUrl ? "_blank" : undefined}
          rel={hasGithubUrl ? "noopener noreferrer" : undefined}
          onClick={(e) => handlePlaceholderLink(e, hasGithubUrl)}
          title={
            hasGithubUrl
              ? `View ${project.title} repository on GitHub`
              : "GitHub repository"
          }
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-900/[0.1] bg-white px-3 py-2.5 text-xs font-medium text-slate-700 shadow-sm transition-colors hover:border-teal-600/40 hover:bg-teal-50 hover:text-teal-800"
        >
          <Github className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>GitHub</span>
        </a>

        {hasLiveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            title={`Open ${project.title} Live Demo`}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-900/[0.1] bg-white px-3 py-2.5 text-xs font-medium text-slate-700 shadow-sm transition-colors hover:border-indigo-600/40 hover:bg-indigo-50 hover:text-indigo-800"
          >
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Live Demo</span>
          </a>
        )}
      </div>
    </motion.article>
  );
}
