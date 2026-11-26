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
      className="group glass-panel glass-panel-hover relative flex h-full flex-col overflow-hidden rounded-2xl p-4 sm:p-6"
    >
      {/* Subtle top-edge highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-400/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Header row: Project Number & Category */}
      <div className="mb-3.5 flex items-center justify-between gap-2 sm:mb-4">
        <span className="shrink-0 font-mono text-xs font-semibold tracking-[0.2em] text-teal-300">
          PROJECT {project.number}
        </span>
        <span className="truncate rounded-full border border-white/[0.08] bg-[#090d16]/85 px-2.5 py-1 text-[10px] font-medium text-slate-400 sm:text-[11px]">
          {project.category}
        </span>
      </div>

      {/* Interactive Visual Preview */}
      <div className="mb-4 overflow-hidden rounded-xl transition-transform duration-300 group-hover:scale-[1.01] sm:mb-5">
        <ProjectVisual type={project.visualType} isHovered={isHovered} />
      </div>

      {/* Title & Short Description */}
      <div className="flex-1">
        <h3 className="font-display text-base font-bold tracking-tight text-slate-50 transition-colors group-hover:text-teal-200 sm:text-xl">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-400 sm:mt-2.5">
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
            className="rounded-lg border border-white/[0.08] bg-[#0a0e18]/90 px-2.5 py-1 font-mono text-[11px] text-slate-300 transition-colors group-hover:border-teal-400/25 group-hover:text-teal-200"
          >
            {tech}
          </motion.span>
        ))}
      </div>

      {/* Card Actions */}
      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/[0.07] pt-4 sm:mt-6">
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-teal-400/15 to-indigo-400/15 px-3 py-2.5 text-xs font-semibold text-teal-200 ring-1 ring-teal-400/30 transition-all hover:from-teal-400/25 hover:to-indigo-400/25 hover:ring-teal-400/55"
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
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-white/[0.09] bg-white/[0.04] px-3 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-teal-400/45 hover:bg-teal-400/10 hover:text-teal-200"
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
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-white/[0.09] bg-white/[0.04] px-3 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-indigo-400/45 hover:bg-indigo-400/10 hover:text-indigo-200"
          >
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Live Demo</span>
          </a>
        )}
      </div>
    </motion.article>
  );
}
