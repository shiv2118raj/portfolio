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
    border: "hover:border-teal-400/35",
    badge: "border-teal-400/20 bg-teal-400/10 text-teal-300",
    glow: "group-hover:shadow-[0_14px_36px_-18px_rgba(45,212,191,0.28)]",
    iconBg: "border-teal-400/25 bg-teal-400/10 text-teal-300",
  },
  purple: {
    border: "hover:border-indigo-400/35",
    badge: "border-indigo-400/20 bg-indigo-400/10 text-indigo-300",
    glow: "group-hover:shadow-[0_14px_36px_-18px_rgba(129,140,248,0.28)]",
    iconBg: "border-indigo-400/25 bg-indigo-400/10 text-indigo-300",
  },
  indigo: {
    border: "hover:border-sky-400/35",
    badge: "border-sky-400/20 bg-sky-400/10 text-sky-300",
    glow: "group-hover:shadow-[0_14px_36px_-18px_rgba(56,189,248,0.26)]",
    iconBg: "border-sky-400/25 bg-sky-400/10 text-sky-300",
  },
  emerald: {
    border: "hover:border-emerald-400/35",
    badge: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
    glow: "group-hover:shadow-[0_14px_36px_-18px_rgba(52,211,153,0.26)]",
    iconBg: "border-emerald-400/25 bg-emerald-400/10 text-emerald-300",
  },
  sky: {
    border: "hover:border-amber-300/35",
    badge: "border-amber-300/20 bg-amber-300/10 text-amber-200",
    glow: "group-hover:shadow-[0_14px_36px_-18px_rgba(252,211,77,0.2)]",
    iconBg: "border-amber-300/25 bg-amber-300/10 text-amber-200",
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
    <section id="skills" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
          <SectionHeading
            eyebrow="Technical Stack"
            title="Tools, Languages & Foundations"
            description="A structured engineering toolkit spanning systems programming, full-stack web architecture, databases, cloud infrastructure, and modern AI workflows."
          />

          {/* Interactive Category Filter */}
          <div
            role="group"
            aria-label="Filter skills by category"
            className="no-scrollbar flex gap-2 overflow-x-auto pb-1 md:flex-wrap md:justify-end md:overflow-visible md:pb-0"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`min-h-[38px] shrink-0 rounded-xl border px-3.5 py-2 text-xs font-medium transition-all ${
                selectedCategory === "all"
                  ? "border-teal-400/45 bg-teal-400/12 text-teal-200 shadow-[0_0_16px_rgba(45,212,191,0.16)]"
                  : "border-white/[0.08] bg-[#0f131c]/70 text-slate-400 hover:border-white/[0.16] hover:text-slate-200"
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
                    ? "border-teal-400/45 bg-teal-400/12 text-teal-200 shadow-[0_0_16px_rgba(45,212,191,0.16)]"
                    : "border-white/[0.08] bg-[#0f131c]/70 text-slate-400 hover:border-white/[0.16] hover:text-slate-200"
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
                className={`group glass-panel rounded-2xl p-4 transition-all duration-300 sm:p-6 ${styles.border} ${styles.glow} ${spanFull}`}
              >
                <div className="mb-4 flex items-start justify-between gap-3 sm:mb-5 sm:gap-4">
                  <div className="flex items-center gap-3 sm:gap-3.5">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border sm:h-11 sm:w-11 ${styles.iconBg}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-slate-50 sm:text-lg">
                        {category.title}
                      </h3>
                      <p className="text-xs text-slate-400">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-white/[0.08] bg-[#090d16]/85 px-2.5 py-1 font-mono text-[11px] text-slate-400">
                    {category.items.length} skills
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 sm:gap-2.5">
                  {category.items.map((skill) => (
                    <motion.div
                      key={skill.name}
                      whileHover={{ scale: 1.03, y: -2 }}
                      transition={{ duration: 0.16 }}
                      className="flex items-center gap-1.5 rounded-xl border border-white/[0.07] bg-[#0a0e18]/85 px-2.5 py-1.5 transition-colors hover:border-white/[0.18] sm:gap-2 sm:px-3 sm:py-2"
                    >
                      <Sparkles
                        className="h-3 w-3 shrink-0 text-slate-500 transition-colors group-hover:text-teal-400"
                        aria-hidden="true"
                      />
                      <span className="text-xs font-medium text-slate-100 sm:text-sm">
                        {skill.name}
                      </span>
                      <span
                        className={`rounded-md border px-1.5 py-0.5 font-mono text-[10px] ${styles.badge}`}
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
