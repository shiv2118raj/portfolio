"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Terminal,
  FileCode2,
  Cpu,
  MapPin,
  Layers,
} from "lucide-react";
import { aboutData, portfolio } from "@/data/portfolio";
import { fadeInUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { SectionHeading } from "@/components/SectionHeading";

type EditorTab = "profile.ts" | "focus.json" | "runtime.log";

export function About() {
  const [activeTab, setActiveTab] = useState<EditorTab>("profile.ts");

  return (
    <section id="about" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: About Narrative */}
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow={aboutData.eyebrow}
              title={aboutData.heading}
            />

            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="mt-6 space-y-4 text-base leading-relaxed text-slate-300 sm:text-[1.05rem]"
            >
              {aboutData.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </motion.div>

            {/* Focus Areas / Engineering Interests */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="mt-8"
            >
              <h3 className="mb-3.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                <Layers className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
                Core Focus &amp; Technical Interests
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {aboutData.focusAreas.map((area) => (
                  <motion.span
                    key={area}
                    variants={fadeInUp}
                    whileHover={{ y: -2 }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#0f131c]/75 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-teal-400/35 hover:text-teal-200 sm:text-sm"
                  >
                    <CheckCircle2
                      className="h-3.5 w-3.5 text-teal-400"
                      aria-hidden="true"
                    />
                    {area}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive Developer Code Workspace Visual */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-6"
          >
            <div className="relative">
              {/* Subtle glow behind editor */}
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-teal-500/15 via-transparent to-indigo-500/15 blur-xl"
              />

              <div className="glass-panel relative overflow-hidden rounded-2xl shadow-2xl">
                {/* Editor Top Chrome */}
                <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#0a0d14]/90 px-4 py-3">
                  <div className="flex items-center gap-2" aria-hidden="true">
                    <span className="h-3 w-3 rounded-full bg-rose-500/75" />
                    <span className="h-3 w-3 rounded-full bg-amber-400/75" />
                    <span className="h-3 w-3 rounded-full bg-emerald-400/75" />
                  </div>

                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                    <Terminal className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
                    <span>shiv-raj-workspace</span>
                  </div>

                  <span className="rounded-md border border-teal-400/20 bg-teal-400/10 px-2 py-0.5 font-mono text-[10px] text-teal-300">
                    TSX
                  </span>
                </div>

                {/* Interactive Tabs */}
                <div
                  role="tablist"
                  aria-label="Developer workspace views"
                  className="no-scrollbar flex overflow-x-auto border-b border-white/[0.08] bg-[#080b11]/75 px-2 pt-2"
                >
                  {(["profile.ts", "focus.json", "runtime.log"] as const).map(
                    (tab) => {
                      const selected = activeTab === tab;
                      return (
                        <button
                          key={tab}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          onClick={() => setActiveTab(tab)}
                          className={`relative flex shrink-0 items-center gap-1.5 rounded-t-lg px-2.5 py-2 font-mono text-[11px] transition-colors sm:px-3 sm:text-xs ${
                            selected
                              ? "border-x border-t border-white/[0.08] bg-[#0e121c] text-teal-300"
                              : "text-slate-400 hover:text-slate-200"
                          }`}
                        >
                          <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{tab}</span>
                        </button>
                      );
                    }
                  )}
                </div>

                {/* Editor Body */}
                <div className="min-h-[240px] overflow-hidden bg-[#0b0f18]/90 p-4 font-mono text-[11.5px] leading-relaxed sm:min-h-[280px] sm:p-6 sm:text-[13px]">
                  {activeTab === "profile.ts" && (
                    <pre className="overflow-x-auto text-slate-300">
                      <code>
                        <span className="text-indigo-400">export const</span>{" "}
                        <span className="text-teal-300">engineer</span> = {"{"}
                        {"\n"}
                        {"  "}name:{" "}
                        <span className="text-emerald-300">
                          &quot;{portfolio.name}&quot;
                        </span>
                        ,{"\n"}
                        {"  "}role:{" "}
                        <span className="text-emerald-300">
                          &quot;Co-founder &amp; CEO @ werbAi.com&quot;
                        </span>
                        ,{"\n"}
                        {"  "}education:{" "}
                        <span className="text-emerald-300">
                          &quot;Information Science Engineer&quot;
                        </span>
                        ,{"\n"}
                        {"  "}website:{" "}
                        <a
                          href={portfolio.company.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-teal-300 underline decoration-teal-400/40 underline-offset-4 hover:text-teal-200"
                        >
                          &quot;{portfolio.company.url}&quot;
                        </a>
                        ,{"\n"}
                        {"  "}location:{" "}
                        <span className="text-emerald-300">
                          &quot;{portfolio.location}&quot;
                        </span>
                        ,{"\n"}
                        {"  "}discipline: [
                        <span className="text-amber-200">
                          &quot;Full-Stack&quot;
                        </span>
                        ,{" "}
                        <span className="text-amber-200">
                          &quot;Applied AI&quot;
                        </span>
                        ,{" "}
                        <span className="text-amber-200">
                          &quot;DSA&quot;
                        </span>
                        ],{"\n"}
                        {"  "}mission:{" "}
                        <span className="text-emerald-300">
                          &quot;Solve real-world problems with reliable software&quot;
                        </span>
                        ,{"\n"}
                        {"}"};
                      </code>
                    </pre>
                  )}

                  {activeTab === "focus.json" && (
                    <pre className="overflow-x-auto text-slate-300">
                      <code>
                        {"{\n"}
                        {"  "}
                        <span className="text-teal-300">&quot;tracks&quot;</span>: [
                        {"\n"}
                        {aboutData.focusAreas.map((item, idx) => (
                          <span key={item}>
                            {"    "}
                            <span className="text-emerald-300">
                              &quot;{item}&quot;
                            </span>
                            {idx < aboutData.focusAreas.length - 1 ? "," : ""}
                            {"\n"}
                          </span>
                        ))}
                        {"  "}
                        {"],\n"}
                        {"  "}
                        <span className="text-teal-300">&quot;mindset&quot;</span>:{" "}
                        <span className="text-indigo-300">
                          &quot;continuous-iteration&quot;
                        </span>
                        {"\n}"}
                      </code>
                    </pre>
                  )}

                  {activeTab === "runtime.log" && (
                    <div className="space-y-2.5 text-slate-300">
                      <p className="text-slate-500">
                        $ init --profile shiv-raj --env production
                      </p>
                      <p>
                        <span className="text-emerald-400">[OK]</span> Loaded
                        Full-Stack architecture (Next.js, React, Node.js, FastAPI)
                      </p>
                      <p>
                        <span className="text-emerald-400">[OK]</span> Connected
                        AI &amp; Vision stack (TensorFlow.js, face-api.js, RASA)
                      </p>
                      <p>
                        <span className="text-emerald-400">[OK]</span> Verified
                        Database &amp; Cloud layer (PostgreSQL, Supabase, MongoDB, Docker)
                      </p>
                      <p className="pt-2 text-teal-300">
                        &gt; Ready to build intelligent, user-focused applications.
                      </p>
                    </div>
                  )}
                </div>

                {/* Bottom Status Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] bg-[#080b11]/95 px-4 py-2.5 text-[11px] text-slate-400">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
                    <span>{portfolio.location}</span>
                  </div>
                  <div className="flex items-center gap-2 font-mono text-indigo-300">
                    <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Next.js • TypeScript • AI</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
