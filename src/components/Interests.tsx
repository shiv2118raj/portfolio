"use client";

import { motion } from "framer-motion";
import {
  Trophy,
  CircleDot,
  PenTool,
  Pencil,
  Compass,
  Sparkles,
} from "lucide-react";
import { interestsData, type InterestItem } from "@/data/portfolio";
import { fadeInUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { SectionHeading } from "@/components/SectionHeading";

const iconMap: Record<InterestItem["iconName"], typeof Trophy> = {
  trophy: Trophy,
  "circle-dot": CircleDot,
  "pen-tool": PenTool,
  pencil: Pencil,
  compass: Compass,
  sparkles: Sparkles,
};

export function Interests() {
  return (
    <section id="interests" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Beyond The Terminal"
          title="Interests & Curiosity"
          description="Creative observation, team athletics, and continuous exploration keep my engineering perspective grounded and inventive."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-10 grid gap-3.5 sm:mt-12 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3"
        >
          {interestsData.map((interest) => {
            const Icon = iconMap[interest.iconName];
            return (
              <motion.div
                key={interest.id}
                variants={fadeInUp}
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ duration: 0.22 }}
                className="group glass-panel glass-panel-hover flex items-start gap-3.5 rounded-2xl p-4 sm:gap-4 sm:p-5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-400/10 text-indigo-300 transition-colors group-hover:border-teal-400/35 group-hover:bg-teal-400/12 group-hover:text-teal-300">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-base font-semibold text-slate-50">
                      {interest.name}
                    </h3>
                    <span className="rounded-md border border-white/[0.08] bg-[#0a0e18]/85 px-2 py-0.5 font-mono text-[10px] text-slate-400">
                      {interest.category}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                    {interest.tagline}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
