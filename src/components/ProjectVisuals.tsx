"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ScanFace,
  ShieldCheck,
  LockOpen,
  Languages,
  Bot,
  FileCheck2,
  Blocks,
  Hash,
  Fingerprint,
} from "lucide-react";
import type { ProjectVisualType } from "@/data/projects";

interface ProjectVisualProps {
  type: ProjectVisualType;
  isHovered?: boolean;
}

export function ProjectVisual({ type, isHovered = false }: ProjectVisualProps) {
  const prefersReducedMotion = useReducedMotion();

  if (type === "face-recognition") {
    return (
      <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl border border-white/[0.08] bg-[#080c14] p-3 sm:h-52 sm:p-4">
        <div
          aria-hidden="true"
          className="bg-grid-pattern absolute inset-0 opacity-45"
        />
        <div
          aria-hidden="true"
          className="absolute -left-10 -top-10 h-36 w-36 rounded-full bg-teal-500/15 blur-2xl"
        />

        {/* Biometric Scanner Frame */}
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { scale: isHovered ? 1.04 : 1 }
          }
          transition={{ duration: 0.35 }}
          className="relative flex h-32 w-48 flex-col items-center justify-center rounded-xl border border-teal-400/30 bg-[#0b101b]/90 p-3 shadow-[0_0_24px_rgba(45,212,191,0.1)] sm:h-36 sm:w-56"
        >
          {/* Corner Brackets */}
          <span className="absolute left-2 top-2 h-3 w-3 border-l-2 border-t-2 border-teal-400" />
          <span className="absolute right-2 top-2 h-3 w-3 border-r-2 border-t-2 border-teal-400" />
          <span className="absolute bottom-2 left-2 h-3 w-3 border-b-2 border-l-2 border-teal-400" />
          <span className="absolute bottom-2 right-2 h-3 w-3 border-b-2 border-r-2 border-teal-400" />

          {/* Scan Sweep */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              animate={{ y: [-40, 40, -40] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-x-4 h-[2px] bg-gradient-to-r from-transparent via-teal-400 to-transparent opacity-80 shadow-[0_0_12px_#2dd4bf]"
            />
          )}

          <ScanFace className="h-10 w-10 text-teal-300 sm:h-12 sm:w-12" aria-hidden="true" />
          <div className="mt-2 flex items-center gap-1.5 font-mono text-[9px] text-teal-200 sm:mt-2.5 sm:gap-2 sm:text-[10px]">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>MATCH CONFIDENCE: VERIFIED</span>
          </div>
        </motion.div>

        {/* Side Telemetry Pills */}
        <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#0b101b]/95 px-2 py-0.5 font-mono text-[9px] text-slate-300 sm:bottom-3 sm:left-3 sm:gap-1.5 sm:px-2.5 sm:py-1 sm:text-[10px]">
          <ShieldCheck className="h-3 w-3 text-emerald-400" aria-hidden="true" />
          <span>RLS Active</span>
        </div>
        <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#0b101b]/95 px-2 py-0.5 font-mono text-[9px] text-teal-300 sm:bottom-3 sm:right-3 sm:gap-1.5 sm:px-2.5 sm:py-1 sm:text-[10px]">
          <LockOpen className="h-3 w-3" aria-hidden="true" />
          <span>Door API</span>
        </div>
      </div>
    );
  }

  if (type === "schemes-finder") {
    const scripts = ["हिन्दी", "ಕನ್ನಡ", "தமிழ்", "తెలుగు", "বাংলা", "मराठी"];
    return (
      <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#080c14] p-3 sm:h-52 sm:p-4">
        <div
          aria-hidden="true"
          className="bg-grid-pattern absolute inset-0 opacity-45"
        />
        <div
          aria-hidden="true"
          className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-indigo-500/15 blur-2xl"
        />

        {/* Top Language Matrix */}
        <div className="relative z-10 flex flex-wrap items-center gap-1 sm:gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-md border border-teal-400/25 bg-teal-400/10 px-1.5 py-0.5 font-mono text-[9px] text-teal-300 sm:px-2 sm:text-[10px]">
            <Languages className="h-3 w-3" aria-hidden="true" />
            9 Languages
          </span>
          {scripts.map((label, idx) => (
            <motion.span
              key={label}
              animate={
                prefersReducedMotion
                  ? undefined
                  : { opacity: [0.65, 1, 0.65] }
              }
              transition={{
                duration: 2.8,
                delay: idx * 0.25,
                repeat: Infinity,
              }}
              className="rounded-md border border-white/[0.08] bg-[#0e131e]/90 px-1.5 py-0.5 text-[10px] text-slate-300 sm:px-2 sm:text-[11px]"
            >
              {label}
            </motion.span>
          ))}
        </div>

        {/* Center RASA & Eligibility Pipeline */}
        <motion.div
          animate={
            prefersReducedMotion ? undefined : { y: isHovered ? -3 : 0 }
          }
          transition={{ duration: 0.3 }}
          className="relative z-10 my-auto flex items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-[#0b101b]/90 px-2.5 py-2.5 sm:px-3.5 sm:py-3"
        >
          <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-indigo-400/30 bg-indigo-400/10 text-indigo-300 sm:h-9 sm:w-9">
              <Bot className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="truncate font-mono text-[10px] font-semibold text-white sm:text-[11px]">
                RASA AI Assistant
              </p>
              <p className="truncate text-[9px] text-slate-400 sm:text-[10px]">
                Eligibility &amp; Scheme Matching
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1 rounded-lg border border-emerald-400/25 bg-emerald-400/10 px-2 py-1 font-mono text-[9px] text-emerald-300 sm:gap-1.5 sm:px-2.5 sm:text-[10px]">
            <FileCheck2 className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
            <span>OCR Ready</span>
          </div>
        </motion.div>

        <div className="relative z-10 flex items-center justify-between font-mono text-[9px] text-slate-400 sm:text-[10px]">
          <span>JWT + REST API</span>
          <span className="text-indigo-300">MongoDB Store</span>
        </div>
      </div>
    );
  }

  // Project 3: Futuristic Blockchain + Biometric Voting Visual
  const blocks = [
    { id: "BLK #01", hash: "0x8a4f...91c2" },
    { id: "BLK #02", hash: "0x3e7b...44d0" },
    { id: "BLK #03", hash: "0x9f1a...e7b8" },
  ];

  return (
    <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-teal-400/20 bg-[#080c14] p-3 shadow-[inset_0_0_32px_rgba(45,212,191,0.05)] sm:h-52 sm:p-4">
      <div
        aria-hidden="true"
        className="bg-grid-pattern absolute inset-0 opacity-50"
      />
      <div
        aria-hidden="true"
        className="absolute -left-10 bottom-0 h-32 w-32 rounded-full bg-teal-500/15 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="absolute -right-10 top-0 h-32 w-32 rounded-full bg-indigo-500/15 blur-2xl"
      />

      {/* Top Biometric Verification Strip */}
      <div className="relative z-10 flex items-center justify-between gap-1.5">
        <div className="flex min-w-0 items-center gap-1.5 rounded-lg border border-teal-400/25 bg-[#0b101b]/95 px-2 py-1 sm:gap-2 sm:px-2.5">
          <Fingerprint className="h-3.5 w-3.5 shrink-0 text-teal-300" aria-hidden="true" />
          <span className="truncate font-mono text-[9px] text-teal-200 sm:text-[10px]">
            face-api.js Biometric Auth
          </span>
        </div>
        <span className="shrink-0 rounded-md border border-indigo-400/25 bg-indigo-400/10 px-1.5 py-0.5 font-mono text-[9px] text-indigo-300 sm:px-2 sm:text-[10px]">
          Tamper-Evident
        </span>
      </div>

      {/* Connected Blockchain Nodes & Hash Chain */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { scale: isHovered ? 1.02 : 1 }}
        transition={{ duration: 0.3 }}
        className="relative z-10 my-auto flex items-center justify-between gap-1 sm:gap-1.5"
      >
        {blocks.map((block, index) => (
          <div key={block.id} className="flex min-w-0 flex-1 items-center gap-1 sm:gap-1.5">
            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      borderColor: [
                        "rgba(45, 212, 191, 0.25)",
                        "rgba(129, 140, 248, 0.55)",
                        "rgba(45, 212, 191, 0.25)",
                      ],
                    }
              }
              transition={{
                duration: 3.2,
                delay: index * 0.5,
                repeat: Infinity,
              }}
              className="min-w-0 flex-1 rounded-lg border bg-[#0b101b]/95 p-1.5 shadow-[0_0_18px_rgba(45,212,191,0.06)] sm:p-2"
            >
              <div className="flex items-center justify-between gap-1">
                <span className="truncate font-mono text-[9px] font-semibold text-teal-300 sm:text-[10px]">
                  {block.id}
                </span>
                <Blocks className="h-2.5 w-2.5 shrink-0 text-indigo-400 sm:h-3 sm:w-3" aria-hidden="true" />
              </div>
              <div className="mt-1 flex items-center gap-1 font-mono text-[8px] text-slate-400 sm:mt-1.5 sm:text-[9px]">
                <Hash className="h-2.5 w-2.5 shrink-0 text-slate-500" aria-hidden="true" />
                <span className="truncate">{block.hash}</span>
              </div>
            </motion.div>

            {index < blocks.length - 1 && (
              <div
                aria-hidden="true"
                className="relative flex w-2.5 shrink-0 items-center justify-center sm:w-4"
              >
                <span className="h-[2px] w-full bg-gradient-to-r from-teal-400/70 to-indigo-400/70" />
                {!prefersReducedMotion && (
                  <motion.span
                    animate={{ x: [-4, 4] }}
                    transition={{
                      duration: 1.4,
                      repeat: Infinity,
                      repeatType: "reverse",
                      delay: index * 0.3,
                    }}
                    className="absolute h-1.5 w-1.5 rounded-full bg-teal-300 shadow-[0_0_6px_#2dd4bf]"
                  />
                )}
              </div>
            )}
          </div>
        ))}
      </motion.div>

      {/* Bottom Status */}
      <div className="relative z-10 flex items-center justify-between gap-2 font-mono text-[9px] text-slate-400 sm:text-[10px]">
        <span className="truncate text-emerald-300">● SHA-256 Chain</span>
        <span className="shrink-0">Supabase RLS</span>
      </div>
    </div>
  );
}
