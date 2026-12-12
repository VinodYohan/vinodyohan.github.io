import React from "react";
import { testingProcess } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

export function ProcessSection() {
  return (
    <section
      id="process"
      className="border-b border-[var(--border)] bg-[var(--surface-subtle)]/60 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Testing Process"
            title="A Clear 5-Step QA Workflow"
            description="A transparent, structured workflow so you always know what is being tested, how issues are logged, and what you will receive at the end of each cycle."
          />
        </Reveal>

        {/* Clean 5-Step Workflow Timeline (No giant decorative numbers or monospace font) */}
        <ol className="mt-12 grid gap-8 border-l border-[var(--border)] pl-6 lg:grid-cols-5 lg:gap-7 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-8">
          {testingProcess.map((item, idx) => (
            <li key={item.step} className="relative">
              <Reveal delayMs={idx * 45}>
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-1.5 h-2 w-2 rounded-full bg-[var(--accent)] lg:-top-[37px] lg:left-0"
                />

                <p className="text-xs font-semibold text-[var(--accent)]">
                  Step {idx + 1}
                </p>

                <h3 className="mt-2 text-base font-bold leading-snug text-[var(--text-primary)]">
                  {item.title}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                  {item.description}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
