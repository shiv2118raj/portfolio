"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Cpu,
  Layers,
  Database,
  Wrench,
  Sparkles,
} from "lucide-react";
import {
  skillCategories,
  type SkillCategory,
  type SkillCategoryId,
} from "@/data/skills";
import { fadeInUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { SectionHeading } from "@/components/SectionHeading";

const categoryIconMap: Record<SkillCategoryId, typeof Code2> = {
  languages: Code2,
  concepts: Cpu,
  frameworks: Layers,
  cloud: Database,
  tools: Wrench,
};

const accentStyles: Record<
  SkillCategory["accent"],
  {
    border: string;
    badge: string;
    glow: string;
    iconBg: string;
  }
> = {
  cyan: {
    border: "hover:border-teal-600/35",
    badge: "border-teal-600/20 bg-teal-50 text-teal-700",
    glow: "group-hover:shadow-[0_14px_36px_-18px_rgba(13,148,136,0.22)]",
    iconBg: "border-teal-600/20 bg-teal-50 text-teal-700",
  },
  purple: {
    border: "hover:border-indigo-600/35",
    badge: "border-indigo-600/20 bg-indigo-50 text-indigo-700",
    glow: "group-hover:shadow-[0_14px_36px_-18px_rgba(79,70,229,0.22)]",
    iconBg: "border-indigo-600/20 bg-indigo-50 text-indigo-700",
  },
  indigo: {
    border: "hover:border-sky-600/35",
    badge: "border-sky-600/20 bg-sky-50 text-sky-700",
    glow: "group-hover:shadow-[0_14px_36px_-18px_rgba(2,132,199,0.2)]",
    iconBg: "border-sky-600/20 bg-sky-50 text-sky-700",
  },
  emerald: {
    border: "hover:border-emerald-600/35",
    badge: "border-emerald-600/20 bg-emerald-50 text-emerald-700",
    glow: "group-hover:shadow-[0_14px_36px_-18px_rgba(5,150,105,0.2)]",
    iconBg: "border-emerald-600/20 bg-emerald-50 text-emerald-700",
  },
  sky: {
    border: "hover:border-amber-600/35",
    badge: "border-amber-600/20 bg-amber-50 text-amber-800",
    glow: "group-hover:shadow-[0_14px_36px_-18px_rgba(217,119,6,0.18)]",
    iconBg: "border-amber-600/20 bg-amber-50 text-amber-700",
  },
};

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<
    SkillCategoryId | "all"
  >("all");

  const visibleCategories =
    selectedCategory === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative w-full py-16 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
          <div className="min-w-0">
            <SectionHeading
              eyebrow="Technical Stack"
              title="Tools, Languages & Foundations"
              description="A structured engineering toolkit spanning systems programming, full-stack web architecture, databases, cloud infrastructure, and modern AI workflows."
            />
          </div>

          {/* Interactive Category Filter */}
          <div
            role="group"
            aria-label="Filter skills by category"
            className="no-scrollbar flex w-full min-w-0 max-w-full gap-2 overflow-x-auto pb-1 md:w-auto md:flex-wrap md:justify-end md:overflow-visible md:pb-0"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`min-h-[38px] shrink-0 rounded-xl border px-3.5 py-2 text-xs font-medium transition-all ${
                selectedCategory === "all"
                  ? "border-teal-600/35 bg-teal-50 font-semibold text-teal-800 shadow-sm"
                  : "border-slate-900/[0.08] bg-white/85 text-slate-600 hover:border-slate-900/[0.16] hover:text-slate-900"
              }`}
            >
              All Areas
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`min-h-[38px] shrink-0 rounded-xl border px-3.5 py-2 text-xs font-medium transition-all ${
                  selectedCategory === cat.id
                    ? "border-teal-600/35 bg-teal-50 font-semibold text-teal-800 shadow-sm"
                    : "border-slate-900/[0.08] bg-white/85 text-slate-600 hover:border-slate-900/[0.16] hover:text-slate-900"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Skill Category Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-10 grid gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2"
        >
          {visibleCategories.map((category, idx) => {
            const Icon = categoryIconMap[category.id];
            const styles = accentStyles[category.accent];
            const spanFull =
              visibleCategories.length === 5 && idx === 4
                ? "md:col-span-2"
                : "";

            return (
              <motion.div
                key={category.id}
                variants={fadeInUp}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className={`group glass-panel min-w-0 rounded-2xl p-4 transition-all duration-300 sm:p-6 ${styles.border} ${styles.glow} ${spanFull}`}
              >
                <div className="mb-4 flex items-start justify-between gap-3 sm:mb-5 sm:gap-4">
                  <div className="flex min-w-0 items-center gap-3 sm:gap-3.5">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border sm:h-11 sm:w-11 ${styles.iconBg}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display truncate text-base font-semibold text-slate-900 sm:text-lg">
                        {category.title}
                      </h3>
                      <p className="truncate text-xs text-slate-500">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-slate-900/[0.08] bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-600">
                    {category.items.length} skills
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 sm:gap-2.5">
                  {category.items.map((skill) => (
                    <motion.div
                      key={skill.name}
                      whileHover={{ scale: 1.03, y: -2 }}
                      transition={{ duration: 0.16 }}
                      className="flex max-w-full items-center gap-1.5 rounded-xl border border-slate-900/[0.08] bg-slate-50/90 px-2.5 py-1.5 transition-colors hover:border-teal-600/30 hover:bg-white sm:gap-2 sm:px-3 sm:py-2"
                    >
                      <Sparkles
                        className="h-3 w-3 shrink-0 text-slate-400 transition-colors group-hover:text-teal-600"
                        aria-hidden="true"
                      />
                      <span className="text-xs font-medium text-slate-800 sm:text-sm">
                        {skill.name}
                      </span>
                      <span
                        className={`shrink-0 rounded-md border px-1.5 py-0.5 font-mono text-[10px] font-medium ${styles.badge}`}
                      >
                        {skill.tag}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
