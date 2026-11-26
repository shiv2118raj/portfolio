"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar, Award, BookOpen } from "lucide-react";
import { educationData } from "@/data/education";
import { fadeInUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { SectionHeading } from "@/components/SectionHeading";

export function Education() {
  return (
    <section id="education" className="relative w-full py-16 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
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
            className="absolute bottom-4 left-[12px] top-3 w-px bg-gradient-to-b from-teal-600/60 via-indigo-600/40 to-slate-900/10 sm:left-[19px]"
          />

          {educationData.map((item) => (
            <motion.div
              key={item.id}
              variants={fadeInUp}
              className="relative min-w-0"
            >
              {/* Timeline node */}
              <div
                aria-hidden="true"
                className={`absolute -left-7 top-6 flex h-6 w-6 items-center justify-center rounded-full border sm:-left-10 ${
                  item.current
                    ? "border-teal-600 bg-teal-50 shadow-[0_0_12px_rgba(13,148,136,0.28)]"
                    : "border-indigo-500/40 bg-white"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    item.current ? "bg-teal-600" : "bg-indigo-600"
                  }`}
                />
              </div>

              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.25 }}
                className="glass-panel glass-panel-hover min-w-0 rounded-2xl p-4 sm:p-7"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div className="min-w-0">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-600/20 bg-teal-50 px-3 py-1 font-mono text-xs font-medium text-teal-800">
                        <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {item.period}
                      </span>
                      {item.current && (
                        <span className="rounded-full border border-emerald-600/20 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                          Pursuing
                        </span>
                      )}
                    </div>

                    <h3 className="font-display break-words text-lg font-bold text-slate-900 sm:text-2xl">
                      {item.institution}
                    </h3>
                    <p className="mt-1 flex items-start gap-2 text-sm font-medium text-indigo-700 sm:items-center sm:text-base">
                      <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 sm:mt-0" aria-hidden="true" />
                      <span className="break-words">{item.degree}</span>
                    </p>
                  </div>

                  {/* Score Badge */}
                  <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-slate-900/[0.08] bg-slate-50 px-3.5 py-2 sm:px-4 sm:py-2.5">
                    <Award className="h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
                    <div className="text-left">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        {item.scoreLabel}
                      </p>
                      <p className="font-display text-base font-bold text-slate-900">
                        {item.scoreValue}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Coursework */}
                {item.coursework && item.coursework.length > 0 && (
                  <div className="mt-5 border-t border-slate-900/[0.08] pt-4 sm:mt-6 sm:pt-5">
                    <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      <BookOpen className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
                      Relevant Coursework
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {item.coursework.map((course) => (
                        <span
                          key={course}
                          className="rounded-lg border border-slate-900/[0.08] bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-teal-600/30 hover:bg-teal-50/70 hover:text-teal-800"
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
