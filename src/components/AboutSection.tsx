import React from "react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

const aboutHighlights = [
  "Manual testing experience across real-world web workflows",
  "Web application testing for e-commerce, banking, and public portals",
  "Functional testing against requirements and user expectations",
  "UI and usability testing for layout clarity and smooth navigation",
  "API testing with Postman for request and response validation",
  "Test case design and execution with structured coverage",
  "Clear bug documentation with reproducible steps and evidence",
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-[var(--border)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left: Narrative */}
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="About Me"
                title="Quality Is Not an Accident. It's a Process."
              />

              <div className="mt-6 space-y-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                <p>
                  I&apos;m{" "}
                  <strong className="font-semibold text-[var(--text-primary)]">
                    Vinod Yohan
                  </strong>
                  , a Software Engineering graduate specializing in Manual
                  Software Quality Assurance. My engineering background helps me
                  understand how web applications are structured—while my QA
                  mindset keeps me focused on how real users experience them.
                </p>
                <p>
                  Through practical QA projects covering e-commerce platforms,
                  banking demo applications, public service websites, REST APIs,
                  and collaborative university development, I have built a
                  disciplined workflow for uncovering functional defects, visual
                  inconsistencies, and usability friction before release.
                </p>
                <p>
                  My goal as a freelance Manual QA Tester is straightforward:
                  give startup founders, developers, and product teams an extra
                  pair of methodical eyes—backed by clean test cases and bug
                  reports that make fixing issues faster and clearer.
                </p>
              </div>
            </div>

            {/* Right: Clean Hairline-Ruled Focus List (No unwanted numbering) */}
            <div className="lg:col-span-6 lg:pt-2">
              <p className="border-b border-[var(--border)] pb-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Core QA Focus Areas
              </p>

              <ul className="divide-y divide-[var(--border)]">
                {aboutHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 py-3.5 text-sm leading-snug text-[var(--text-secondary)]"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
