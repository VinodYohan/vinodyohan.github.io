import React from "react";
import { skillCategories } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-[var(--border)] bg-[var(--surface-subtle)]/60 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Skills & Tools"
            title="QA Methodologies, Tools & Technical Foundations"
            description="Practical capabilities across manual testing practices, defect tracking, API inspection, and foundational web technologies."
          />
        </Reveal>

        {/* Structured 3-Row Matrix (No unwanted numbering) */}
        <div className="mt-12 divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {skillCategories.map((category, idx) => (
            <Reveal key={category.title} delayMs={idx * 55}>
              <div className="grid gap-6 py-7 md:grid-cols-12 md:items-baseline md:py-8">
                <div className="md:col-span-4">
                  <h3 className="text-lg font-bold tracking-tight text-[var(--text-primary)]">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                    {category.subtitle}
                  </p>
                </div>

                <ul className="flex flex-wrap gap-2.5 md:col-span-8">
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
