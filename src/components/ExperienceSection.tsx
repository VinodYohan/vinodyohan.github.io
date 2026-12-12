import React from "react";
import { ExternalLink } from "lucide-react";
import {
  certificationEntries,
  educationEntries,
  experienceEntries,
} from "@/data/experience";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-[var(--border)] bg-[var(--surface-subtle)]/60 py-14 sm:py-18 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Background & Credentials"
            title="Experience, Education & Certifications"
            description="Verified industry internships, Software Engineering degree qualifications, and QA/technology certifications."
          />
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Work Experience & Education (Small Clean Typography) */}
          <Reveal className="lg:col-span-6">
            <div>
              <h3 className="border-b border-[var(--border)] pb-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Work Experience
              </h3>

              <ul className="divide-y divide-[var(--border)]">
                {experienceEntries.map((item) => (
                  <li key={item.id} className="py-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-[13px] font-semibold text-[var(--text-primary)]">
                        {item.role}
                      </h4>
                      <span className="text-xs font-medium text-[var(--accent)]">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-[var(--text-secondary)]">
                      {item.company}
                      <span className="text-[var(--text-muted)]">
                        {" "}
                        · {item.employmentType}
                      </span>
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                      {item.summary}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <h3 className="border-b border-[var(--border)] pb-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Education
              </h3>

              <ul className="divide-y divide-[var(--border)]">
                {educationEntries.map((edu) => (
                  <li key={edu.id} className="py-3.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-[13px] font-semibold text-[var(--text-primary)]">
                        {edu.degree}
                      </h4>
                      <span className="text-xs font-medium text-[var(--accent)]">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                      {edu.institution}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Right Column: Verified Certifications (Small Clean Typography) */}
          <Reveal className="lg:col-span-6" delayMs={60}>
            <h3 className="border-b border-[var(--border)] pb-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Licenses &amp; Certifications
            </h3>

            <ul className="divide-y divide-[var(--border)]">
              {certificationEntries.map((cert) => (
                <li key={cert.id} className="py-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h4 className="text-[13px] font-semibold leading-snug text-[var(--text-primary)]">
                        {cert.title}
                      </h4>
                      <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                        {cert.issuer}
                        {cert.issued ? ` · Issued ${cert.issued}` : ""}
                      </p>
                    </div>

                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Verify ${cert.title} certificate`}
                      className="inline-flex shrink-0 items-center gap-1 pt-0.5 text-xs font-medium text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
                    >
                      <span>Verify</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
