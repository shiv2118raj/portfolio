"use client";

import { motion } from "framer-motion";
import { BadgeCheck, ShieldCheck } from "lucide-react";
import { certificationsData } from "@/data/education";
import { fadeInUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { SectionHeading } from "@/components/SectionHeading";

export function Certifications() {
  return (
    <section id="certifications" className="relative w-full py-16 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications"
          description="Verified foundational coursework across modern web standards, client-side JavaScript, and networking protocols."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4"
        >
          {certificationsData.map((cert) => (
            <motion.div
              key={cert.id}
              variants={fadeInUp}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.25 }}
              className="group glass-panel glass-panel-hover relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl p-5 sm:p-6"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-teal-400/15 blur-xl transition-opacity group-hover:bg-teal-400/25"
              />

              <div className="min-w-0">
                <div className="mb-5 flex items-center justify-between gap-2">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-teal-600/20 bg-teal-50 text-teal-700">
                    <BadgeCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="truncate rounded-md border border-slate-900/[0.08] bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-600">
                    {cert.credentialCode}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-slate-900 transition-colors group-hover:text-teal-700">
                  {cert.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-indigo-700">
                  {cert.issuer}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-2 border-t border-slate-900/[0.08] pt-3.5 text-xs text-slate-500">
                <span className="truncate">{cert.category}</span>
                <span className="inline-flex shrink-0 items-center gap-1 font-medium text-emerald-700">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Completed
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
