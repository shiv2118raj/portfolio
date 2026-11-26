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
    <section id="about" className="relative w-full py-16 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: About Narrative */}
          <div className="min-w-0 lg:col-span-6">
            <SectionHeading
              eyebrow={aboutData.eyebrow}
              title={aboutData.heading}
            />

            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-[1.05rem]"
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
              <h3 className="mb-3.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                <Layers className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
                Core Focus &amp; Technical Interests
              </h3>
              <div className="flex flex-wrap gap-2 sm:gap-2.5">
                {aboutData.focusAreas.map((area) => (
                  <motion.span
                    key={area}
                    variants={fadeInUp}
                    whileHover={{ y: -2 }}
                    className="inline-flex max-w-full items-center gap-1.5 rounded-xl border border-slate-900/[0.08] bg-white/90 px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition-colors hover:border-teal-600/35 hover:text-teal-800 sm:text-sm"
                  >
                    <CheckCircle2
                      className="h-3.5 w-3.5 shrink-0 text-teal-600"
                      aria-hidden="true"
                    />
                    <span className="truncate">{area}</span>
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
            className="min-w-0 lg:col-span-6"
          >
            <div className="relative w-full min-w-0">
              {/* Subtle glow behind editor */}
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-teal-500/15 via-transparent to-indigo-500/15 blur-xl"
              />

              <div className="glass-panel relative w-full overflow-hidden rounded-2xl shadow-lg">
                {/* Editor Top Chrome */}
                <div className="flex items-center justify-between gap-2 border-b border-slate-900/[0.08] bg-slate-100/90 px-4 py-3">
                  <div className="flex shrink-0 items-center gap-2" aria-hidden="true">
                    <span className="h-3 w-3 rounded-full bg-rose-400" />
                    <span className="h-3 w-3 rounded-full bg-amber-400" />
                    <span className="h-3 w-3 rounded-full bg-emerald-400" />
                  </div>

                  <div className="flex min-w-0 items-center gap-1.5 font-mono text-[11px] text-slate-600">
                    <Terminal className="h-3.5 w-3.5 shrink-0 text-teal-600" aria-hidden="true" />
                    <span className="truncate">shiv-raj-workspace</span>
                  </div>

                  <span className="shrink-0 rounded-md border border-teal-600/20 bg-teal-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-teal-700">
                    TSX
                  </span>
                </div>

                {/* Interactive Tabs */}
                <div
                  role="tablist"
                  aria-label="Developer workspace views"
                  className="no-scrollbar flex overflow-x-auto border-b border-slate-900/[0.08] bg-slate-50/90 px-2 pt-2"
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
                              ? "border-x border-t border-slate-900/[0.08] bg-white font-semibold text-teal-700"
                              : "text-slate-500 hover:text-slate-900"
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
                <div className="min-h-[240px] w-full overflow-hidden bg-white/95 p-4 font-mono text-[11px] leading-relaxed sm:min-h-[280px] sm:p-6 sm:text-[13px]">
                  {activeTab === "profile.ts" && (
                    <pre className="w-full overflow-x-auto text-slate-700">
                      <code>
                        <span className="font-semibold text-indigo-600">export const</span>{" "}
                        <span className="font-semibold text-teal-700">engineer</span> = {"{"}
                        {"\n"}
                        {"  "}name:{" "}
                        <span className="text-emerald-700">
                          &quot;{portfolio.name}&quot;
                        </span>
                        ,{"\n"}
                        {"  "}role:{" "}
                        <span className="text-emerald-700">
                          &quot;Co-founder &amp; CEO @ werbAi.com&quot;
                        </span>
                        ,{"\n"}
                        {"  "}education:{" "}
                        <span className="text-emerald-700">
                          &quot;Information Science Engineer&quot;
                        </span>
                        ,{"\n"}
                        {"  "}website:{" "}
                        <a
                          href={portfolio.company.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-teal-700 underline decoration-teal-500/50 underline-offset-4 hover:text-teal-900"
                        >
                          &quot;{portfolio.company.url}&quot;
                        </a>
                        ,{"\n"}
                        {"  "}location:{" "}
                        <span className="text-emerald-700">
                          &quot;{portfolio.location}&quot;
                        </span>
                        ,{"\n"}
                        {"  "}discipline: [
                        <span className="text-amber-700">
                          &quot;Full-Stack&quot;
                        </span>
                        ,{" "}
                        <span className="text-amber-700">
                          &quot;Applied AI&quot;
                        </span>
                        ,{" "}
                        <span className="text-amber-700">
                          &quot;DSA&quot;
                        </span>
                        ],{"\n"}
                        {"  "}mission:{" "}
                        <span className="text-emerald-700">
                          &quot;Build reliable real-world software&quot;
                        </span>
                        ,{"\n"}
                        {"}"};
                      </code>
                    </pre>
                  )}

                  {activeTab === "focus.json" && (
                    <pre className="w-full overflow-x-auto text-slate-700">
                      <code>
                        {"{\n"}
                        {"  "}
                        <span className="font-semibold text-teal-700">&quot;tracks&quot;</span>: [
                        {"\n"}
                        {aboutData.focusAreas.map((item, idx) => (
                          <span key={item}>
                            {"    "}
                            <span className="text-emerald-700">
                              &quot;{item}&quot;
                            </span>
                            {idx < aboutData.focusAreas.length - 1 ? "," : ""}
                            {"\n"}
                          </span>
                        ))}
                        {"  "}
                        {"],\n"}
                        {"  "}
                        <span className="font-semibold text-teal-700">&quot;mindset&quot;</span>:{" "}
                        <span className="text-indigo-600">
                          &quot;continuous-iteration&quot;
                        </span>
                        {"\n}"}
                      </code>
                    </pre>
                  )}

                  {activeTab === "runtime.log" && (
                    <div className="space-y-2.5 text-slate-700">
                      <p className="text-slate-500">
                        $ init --profile shiv-raj --env production
                      </p>
                      <p>
                        <span className="font-semibold text-emerald-600">[OK]</span> Loaded
                        Full-Stack architecture (Next.js, React, Node.js, FastAPI)
                      </p>
                      <p>
                        <span className="font-semibold text-emerald-600">[OK]</span> Connected
                        AI &amp; Vision stack (TensorFlow.js, face-api.js, RASA)
                      </p>
                      <p>
                        <span className="font-semibold text-emerald-600">[OK]</span> Verified
                        Database &amp; Cloud layer (PostgreSQL, Supabase, MongoDB, Docker)
                      </p>
                      <p className="pt-2 font-medium text-teal-700">
                        &gt; Ready to build intelligent, user-focused applications.
                      </p>
                    </div>
                  )}
                </div>

                {/* Bottom Status Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-900/[0.08] bg-slate-50/95 px-4 py-2.5 text-[11px] text-slate-600">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
                    <span>{portfolio.location}</span>
                  </div>
                  <div className="flex items-center gap-2 font-mono font-medium text-indigo-700">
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
