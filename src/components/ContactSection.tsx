"use client";

import React, { useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { contactConfig, siteConfig } from "@/config/site";
import { projectTypesForForm } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

type FormStatus = "idle" | "submitting" | "success" | "error" | "unconfigured";

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState<string>(projectTypesForForm[0]);
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [showErrorSummary, setShowErrorSummary] = useState(false);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");
  const errorSummaryRef = useRef<HTMLDivElement | null>(null);

  const isEndpointConfigured = Boolean(contactConfig.formspreeEndpoint.trim());

  const validateFields = (
    values: { name: string; email: string; message: string }
  ): FieldErrors => {
    const errors: FieldErrors = {};
    if (!values.name.trim()) {
      errors.name = "Please enter your name.";
    }
    if (!values.email.trim()) {
      errors.email = "Please enter your email address.";
    } else if (!EMAIL_PATTERN.test(values.email.trim())) {
      errors.email = "Please enter a valid email address (e.g. you@company.com).";
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      errors.message =
        "Please include a brief project description (at least 10 characters).";
    }
    return errors;
  };

  const handleFieldBlur = (field: keyof FieldErrors) => {
    const errors = validateFields({ name, email, message });
    setFieldErrors((prev) => ({ ...prev, [field]: errors[field] }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const errors = validateFields({ name, email, message });
    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      setShowErrorSummary(true);
      requestAnimationFrame(() => {
        errorSummaryRef.current?.focus();
      });
      return;
    }

    setShowErrorSummary(false);

    if (!isEndpointConfigured) {
      setStatus("unconfigured");
      setFeedback(
        "The Formspree endpoint is not configured yet. Please reach out directly via email, WhatsApp, or LinkedIn while the form endpoint is being connected."
      );
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch(contactConfig.formspreeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          projectType,
          message: message.trim(),
        }),
      });

      if (response.ok) {
        setStatus("success");
        setFeedback(
          "Thank you for reaching out. Your message has been sent—I will get back to you promptly."
        );
        setName("");
        setEmail("");
        setProjectType(projectTypesForForm[0]);
        setMessage("");
      } else {
        const data = await response.json().catch(() => null);
        const errorMessage =
          data?.errors?.[0]?.message ||
          "Unable to send your message right now. Please try again or email me directly.";
        setStatus("error");
        setFeedback(errorMessage);
      }
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while sending your message. Please check your connection or email me directly."
      );
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Contact"
            title="Let's Make Your Product Better."
            description="Looking for structured manual testing, clear bug reports, or pre-release QA support for your web application? Get in touch to discuss your project scope."
          />
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left: Direct Contact Details */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col border-t border-[var(--border)] pt-6">
              <div className="inline-flex w-fit items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[var(--status-pass)]"
                  aria-hidden="true"
                />
                <span>{siteConfig.availabilityLabel}</span>
              </div>

              <h3 className="mt-4 text-lg font-bold text-[var(--text-primary)]">
                Direct Contact Channels
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                Open to freelance QA testing engagements, short-term release
                audits, and remote collaboration with international teams.
              </p>

              <ul className="mt-6 divide-y divide-[var(--border)] border-y border-[var(--border)]">
                <li>
                  <a
                    href={`mailto:${contactConfig.email}`}
                    className="group flex items-center gap-3.5 py-4 transition-colors"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                        Email
                      </p>
                      <p className="truncate text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                        {contactConfig.email}
                      </p>
                    </div>
                  </a>
                </li>

                <li>
                  <a
                    href={contactConfig.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 py-4 transition-colors"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <Linkedin
                        className="h-4 w-4 shrink-0 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                          LinkedIn
                        </p>
                        <p className="truncate text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                          {contactConfig.linkedinLabel}
                        </p>
                      </div>
                    </div>
                    <ExternalLink
                      className="h-4 w-4 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent)]"
                      aria-hidden="true"
                    />
                  </a>
                </li>

                <li>
                  <a
                    href={contactConfig.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 py-4 transition-colors"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <MessageCircle
                        className="h-4 w-4 shrink-0 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                          WhatsApp
                        </p>
                        <p className="truncate text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                          {contactConfig.whatsappDisplay}
                        </p>
                      </div>
                    </div>
                    <ExternalLink
                      className="h-4 w-4 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent)]"
                      aria-hidden="true"
                    />
                  </a>
                </li>

                <li>
                  <a
                    href={contactConfig.phoneHref}
                    className="group flex items-center gap-3.5 py-4 transition-colors"
                  >
                    <Phone
                      className="h-4 w-4 shrink-0 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                        Direct Call
                      </p>
                      <p className="truncate text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                        {contactConfig.phoneDisplay}
                      </p>
                    </div>
                  </a>
                </li>

                {contactConfig.githubUrl ? (
                  <li>
                    <a
                      href={contactConfig.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 py-4 transition-colors"
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        <Github
                          className="h-4 w-4 shrink-0 text-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                            GitHub
                          </p>
                          <p className="truncate text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                            View GitHub Profile
                          </p>
                        </div>
                      </div>
                      <ExternalLink
                        className="h-4 w-4 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent)]"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ) : null}
              </ul>
            </div>
          </Reveal>

          {/* Right: Contact Form (Formspree-ready) */}
          <Reveal className="lg:col-span-7" delayMs={80}>
            <div className="surface-card rounded-2xl p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-[var(--text-primary)]">
                  Send a Project Inquiry
                </h3>
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                {showErrorSummary && Object.keys(fieldErrors).length > 0 ? (
                  <div
                    ref={errorSummaryRef}
                    role="alert"
                    tabIndex={-1}
                    aria-labelledby="contact-error-summary-title"
                    className="rounded-xl border border-[var(--status-bug)]/40 bg-[var(--status-bug-soft)] p-4 text-xs text-[var(--status-bug)]"
                  >
                    <p
                      id="contact-error-summary-title"
                      className="font-semibold"
                    >
                      Please review the highlighted fields before submitting:
                    </p>
                    <ul className="mt-2 list-disc space-y-1 pl-4">
                      {fieldErrors.name ? (
                        <li>
                          <a
                            href="#contact-name"
                            className="underline underline-offset-2"
                          >
                            {fieldErrors.name}
                          </a>
                        </li>
                      ) : null}
                      {fieldErrors.email ? (
                        <li>
                          <a
                            href="#contact-email"
                            className="underline underline-offset-2"
                          >
                            {fieldErrors.email}
                          </a>
                        </li>
                      ) : null}
                      {fieldErrors.message ? (
                        <li>
                          <a
                            href="#contact-message"
                            className="underline underline-offset-2"
                          >
                            {fieldErrors.message}
                          </a>
                        </li>
                      ) : null}
                    </ul>
                  </div>
                ) : null}

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={
                        fieldErrors.name ? "contact-name-error" : undefined
                      }
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (fieldErrors.name) {
                          setFieldErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      onBlur={() => handleFieldBlur("name")}
                      placeholder="Your full name"
                      className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none aria-[invalid=true]:border-[var(--status-bug)]"
                    />
                    {fieldErrors.name ? (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 text-xs text-[var(--status-bug)]"
                      >
                        {fieldErrors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={
                        fieldErrors.email ? "contact-email-error" : undefined
                      }
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (fieldErrors.email) {
                          setFieldErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      onBlur={() => handleFieldBlur("email")}
                      placeholder="you@company.com"
                      className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none aria-[invalid=true]:border-[var(--status-bug)]"
                    />
                    {fieldErrors.email ? (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 text-xs text-[var(--status-bug)]"
                      >
                        {fieldErrors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-project-type"
                    className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Project Type
                  </label>
                  <select
                    id="contact-project-type"
                    name="projectType"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-3 text-sm text-[var(--text-primary)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                  >
                    {projectTypesForForm.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={
                      fieldErrors.message ? "contact-message-error" : undefined
                    }
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (fieldErrors.message) {
                        setFieldErrors((prev) => ({
                          ...prev,
                          message: undefined,
                        }));
                      }
                    }}
                    onBlur={() => handleFieldBlur("message")}
                    placeholder="Share a brief overview of your web application, testing goals, and timeline..."
                    className="mt-2 w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none aria-[invalid=true]:border-[var(--status-bug)]"
                  />
                  {fieldErrors.message ? (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 text-xs text-[var(--status-bug)]"
                    >
                      {fieldErrors.message}
                    </p>
                  ) : null}
                </div>

                {feedback ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className={
                      status === "success"
                        ? "flex items-start gap-2.5 rounded-xl border border-[var(--status-pass)]/30 bg-[var(--status-pass-soft)] p-3.5 text-xs text-[var(--status-pass)]"
                        : "flex items-start gap-2.5 rounded-xl border border-[var(--status-bug)]/30 bg-[var(--status-bug-soft)] p-3.5 text-xs text-[var(--status-bug)]"
                    }
                  >
                    {status === "success" ? (
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <span>{feedback}</span>
                  </div>
                ) : null}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent-solid)] px-6 py-3 text-sm font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-solid-hover)] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {status === "submitting" ? "Sending..." : "Send Inquiry"}
                    </span>
                  </button>

                  <a
                    href={`mailto:${contactConfig.email}?subject=Manual%20QA%20Project%20Inquiry`}
                    className="text-xs font-medium text-[var(--text-muted)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:underline"
                  >
                    Or open in your email client
                  </a>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
