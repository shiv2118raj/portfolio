"use client";

import { motion } from "framer-motion";
import { BadgeCheck, ShieldCheck } from "lucide-react";
import { certificationsData } from "@/data/education";
import { fadeInUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { SectionHeading } from "@/components/SectionHeading";

export function Certifications() {
  return (
    <section id="certifications" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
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
              className="group glass-panel glass-panel-hover relative flex flex-col justify-between overflow-hidden rounded-2xl p-5 sm:p-6"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-teal-500/10 blur-xl transition-opacity group-hover:bg-teal-500/20"
              />

              <div>
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-teal-400/25 bg-teal-400/10 text-teal-300">
                    <BadgeCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="rounded-md border border-white/[0.08] bg-[#0a0e18]/90 px-2 py-0.5 font-mono text-[10px] text-slate-400">
                    {cert.credentialCode}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-slate-50 transition-colors group-hover:text-teal-200">
                  {cert.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-indigo-300">
                  {cert.issuer}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-3.5 text-xs text-slate-400">
                <span>{cert.category}</span>
                <span className="inline-flex items-center gap-1 text-emerald-300">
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
