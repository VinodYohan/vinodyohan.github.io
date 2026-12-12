import React from "react";
import { whyWorkWithMe } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

export function WhyWorkWithMeSection() {
  return (
    <section
      id="why-me"
      className="border-b border-[var(--border)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Anchored Editorial Heading */}
          <div className="lg:col-span-4">
            <Reveal>
              <SectionHeader
                eyebrow="Why Work With Me"
                title="Dependable Manual QA Focused on Real Product Quality"
                description="No unrealistic promises of bug-free software—just methodical testing, honest communication, and clear documentation that helps your team ship with stronger confidence."
              />
            </Reveal>
          </div>

          {/* Right: 2-Column Clean Principles (No unwanted numbering) */}
          <div className="lg:col-span-8">
            <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {whyWorkWithMe.map((pillar, idx) => (
                <Reveal key={pillar.title} delayMs={Math.min(idx * 45, 200)}>
                  <div className="border-t border-[var(--border)] pt-5">
                    <h3 className="text-base font-bold text-[var(--text-primary)]">
                      {pillar.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
