"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar, Award, BookOpen } from "lucide-react";
import { educationData } from "@/data/education";
import { fadeInUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { SectionHeading } from "@/components/SectionHeading";

export function Education() {
  return (
    <section id="education" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academic Background"
          title="Education Timeline"
          description="Building strong theoretical foundations in Information Science, algorithms, networking, and systems engineering."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="relative mt-10 space-y-6 pl-7 sm:mt-14 sm:space-y-8 sm:pl-10"
        >
          {/* Vertical animated timeline rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-[12px] top-3 w-px bg-gradient-to-b from-teal-400/65 via-indigo-400/45 to-white/[0.08] sm:left-[19px]"
          />

          {educationData.map((item) => (
            <motion.div
              key={item.id}
              variants={fadeInUp}
              className="relative"
            >
              {/* Timeline node */}
              <div
                aria-hidden="true"
                className={`absolute -left-7 top-6 flex h-6 w-6 items-center justify-center rounded-full border sm:-left-10 ${
                  item.current
                    ? "border-teal-400 bg-teal-400/20 shadow-[0_0_16px_rgba(45,212,191,0.5)]"
                    : "border-indigo-400/50 bg-[#0b0f18]"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    item.current ? "bg-teal-300" : "bg-indigo-400"
                  }`}
                />
              </div>

              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.25 }}
                className="glass-panel glass-panel-hover rounded-2xl p-5 sm:p-7"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div className="min-w-0">
                    <div className="mb-2 flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-400/20 bg-teal-400/[0.08] px-3 py-1 font-mono text-xs text-teal-300">
                        <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {item.period}
                      </span>
                      {item.current && (
                        <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                          Pursuing
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-lg font-bold text-slate-50 sm:text-2xl">
                      {item.institution}
                    </h3>
                    <p className="mt-1 flex items-center gap-2 text-sm font-medium text-indigo-300 sm:text-base">
                      <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{item.degree}</span>
                    </p>
                  </div>

                  {/* Score Badge */}
                  <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-white/[0.08] bg-[#090d16]/90 px-4 py-2.5">
                    <Award className="h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                    <div className="text-left">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        {item.scoreLabel}
                      </p>
                      <p className="font-display text-base font-bold text-white">
                        {item.scoreValue}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Coursework */}
                {item.coursework && item.coursework.length > 0 && (
                  <div className="mt-6 border-t border-white/[0.07] pt-5">
                    <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                      <BookOpen className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
                      Relevant Coursework
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {item.coursework.map((course) => (
                        <span
                          key={course}
                          className="rounded-lg border border-white/[0.07] bg-[#0a0e18]/85 px-3 py-1.5 text-xs text-slate-300 transition-colors hover:border-teal-400/35 hover:text-teal-200"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
