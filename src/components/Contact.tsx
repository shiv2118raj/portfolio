"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  Github,
  Linkedin,
  MapPin,
  Send,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
} from "lucide-react";
import {
  contactLinks,
  contactSectionData,
  portfolio,
} from "@/data/portfolio";
import { fadeInUp, viewportOnce } from "@/lib/motion";
import { SectionHeading } from "@/components/SectionHeading";
import { MagneticButton } from "@/components/MagneticButton";

interface FormStatus {
  type: "idle" | "submitting" | "success" | "unconfigured" | "error";
  message?: string;
}

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<FormStatus>({ type: "idle" });

  const formspreeEndpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

  const mailtoDraftHref = `mailto:${portfolio.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${name || "Visitor"}`
  )}&body=${encodeURIComponent(
    `${message ? `${message}\n\n` : ""}From: ${name || "N/A"} (${email || "N/A"})`
  )}`;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({
        type: "error",
        message: "Please fill in your name, email, and message.",
      });
      return;
    }

    setStatus({ type: "submitting" });

    try {
      const targetUrl = formspreeEndpoint || "/api/contact";
      const response = await fetch(targetUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        configured?: boolean;
        message?: string;
        error?: string;
      };

      if (response.ok) {
        setStatus({
          type: "success",
          message:
            data.message ||
            "Your message has been delivered. Thank you for reaching out!",
        });
        setName("");
        setEmail("");
        setMessage("");
        return;
      }

      if (response.status === 501 || data.configured === false) {
        setStatus({
          type: "unconfigured",
          message:
            data.error ||
            "Automated email backend is not connected yet. Send directly via your email client below.",
        });
        return;
      }

      setStatus({
        type: "error",
        message:
          data.error ||
          "Could not submit the form right now. Please email directly.",
      });
    } catch {
      setStatus({
        type: "error",
        message:
          "Network error while sending. Please use the Email Me button directly.",
      });
    }
  };

  return (
    <section id="contact" className="relative w-full py-16 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={contactSectionData.eyebrow}
          title={contactSectionData.headline}
          description={contactSectionData.supportingText}
        />

        <div className="mt-10 grid gap-6 sm:mt-12 sm:gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Channels & Action Buttons */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="min-w-0 space-y-6 lg:col-span-5"
          >
            <div className="glass-panel rounded-2xl p-4 sm:p-7">
              <h3 className="font-display text-lg font-semibold text-slate-900">
                Direct Contact Details
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Reach out directly via email, phone, or developer profiles.
              </p>

              <div className="mt-6 space-y-3.5">
                <a
                  href={contactLinks.emailHref}
                  className="flex min-w-0 items-center gap-3.5 rounded-xl border border-slate-900/[0.08] bg-slate-50/90 p-3.5 transition-colors hover:border-teal-600/35 hover:bg-white"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-teal-600/20 bg-teal-50 text-teal-700">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                      Email
                    </p>
                    <p className="truncate text-sm font-medium text-slate-900">
                      {portfolio.email}
                    </p>
                  </div>
                </a>

                <a
                  href={contactLinks.phoneHref}
                  className="flex min-w-0 items-center gap-3.5 rounded-xl border border-slate-900/[0.08] bg-slate-50/90 p-3.5 transition-colors hover:border-indigo-600/35 hover:bg-white"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-indigo-600/20 bg-indigo-50 text-indigo-600">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                      Phone
                    </p>
                    <p className="truncate text-sm font-medium text-slate-900">
                      {portfolio.phone}
                    </p>
                  </div>
                </a>

                <div className="flex min-w-0 items-center gap-3.5 rounded-xl border border-slate-900/[0.08] bg-slate-50/90 p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-900/[0.08] bg-white text-slate-600">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                      Location
                    </p>
                    <p className="truncate text-sm font-medium text-slate-900">
                      {portfolio.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 grid grid-cols-2 gap-2.5 border-t border-slate-900/[0.08] pt-6 sm:gap-3">
                <MagneticButton className="w-full">
                  <a
                    href={contactLinks.emailHref}
                    className="flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-teal-600 to-indigo-600 px-3 py-2.5 text-xs font-semibold text-white shadow-sm transition-all hover:brightness-105 sm:gap-2 sm:px-4 sm:py-3 sm:text-sm"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">Email Me</span>
                  </a>
                </MagneticButton>

                <MagneticButton className="w-full">
                  <a
                    href={contactLinks.phoneHref}
                    className="flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-900/[0.1] bg-white px-3 py-2.5 text-xs font-semibold text-slate-800 shadow-sm transition-colors hover:border-indigo-600/40 hover:text-indigo-700 sm:gap-2 sm:px-4 sm:py-3 sm:text-sm"
                  >
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">Call Me</span>
                  </a>
                </MagneticButton>

                <a
                  href={contactLinks.githubHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-slate-900/[0.08] bg-slate-50 px-3 py-2.5 text-xs font-medium text-slate-700 transition-colors hover:border-teal-600/40 hover:bg-white hover:text-teal-700 sm:px-4 sm:text-sm"
                >
                  <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>GitHub</span>
                </a>

                <a
                  href={contactLinks.linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-slate-900/[0.08] bg-slate-50 px-3 py-2.5 text-xs font-medium text-slate-700 transition-colors hover:border-teal-600/40 hover:bg-white hover:text-teal-700 sm:px-4 sm:text-sm"
                >
                  <Linkedin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="min-w-0 lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-2xl p-4 sm:p-8"
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-slate-900">
                  Send a Message
                </h3>
                <span className="rounded-full border border-teal-600/20 bg-teal-50 px-3 py-1 font-mono text-[11px] font-medium text-teal-800">
                  Open to Opportunities
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                <div className="min-w-0">
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-600"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-slate-900/[0.12] bg-white px-4 py-3 text-base text-slate-900 placeholder-slate-400 transition-colors focus:border-teal-600 focus:outline-none sm:text-sm"
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-600"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-900/[0.12] bg-white px-4 py-3 text-base text-slate-900 placeholder-slate-400 transition-colors focus:border-teal-600 focus:outline-none sm:text-sm"
                  />
                </div>
              </div>

              <div className="mt-4 sm:mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-600"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project, role, or idea..."
                  className="w-full resize-y rounded-xl border border-slate-900/[0.12] bg-white px-4 py-3 text-base text-slate-900 placeholder-slate-400 transition-colors focus:border-teal-600 focus:outline-none sm:text-sm"
                />
              </div>

              {/* Status Feedback */}
              {status.type !== "idle" && status.type !== "submitting" && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-5 rounded-xl border p-4 text-sm ${
                    status.type === "success"
                      ? "border-emerald-600/25 bg-emerald-50 text-emerald-900"
                      : status.type === "unconfigured"
                      ? "border-amber-600/25 bg-amber-50 text-amber-900"
                      : "border-rose-600/25 bg-rose-50 text-rose-900"
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {status.type === "success" ? (
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                    ) : (
                      <AlertTriangle
                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                        aria-hidden="true"
                      />
                    )}
                    <div className="space-y-2">
                      <p>{status.message}</p>
                      {(status.type === "unconfigured" ||
                        status.type === "error") && (
                        <a
                          href={mailtoDraftHref}
                          className="inline-flex items-center gap-1.5 font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900"
                        >
                          <span>Open pre-filled draft in your email app</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <p className="order-2 text-xs text-slate-500 sm:order-1">
                  Direct email &amp; phone channels available anytime.
                </p>

                <button
                  type="submit"
                  disabled={status.type === "submitting"}
                  className="order-1 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 via-teal-500 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-6px_rgba(13,148,136,0.38)] transition-all hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60 sm:order-2 sm:w-auto"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {status.type === "submitting" ? "Sending..." : "Send Message"}
                  </span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
