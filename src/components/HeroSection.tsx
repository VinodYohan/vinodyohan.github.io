"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { siteConfig } from "@/config/site";

export function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="border-b border-[var(--border)] py-12 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Top Bar (No monospace font) */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4 text-xs">
          <span className="font-medium tracking-wide text-[var(--text-muted)]">
            {siteConfig.name} · {siteConfig.shortRole}
          </span>
          <span className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[var(--status-pass)]"
              aria-hidden="true"
            />
            {siteConfig.availabilityLabel}
          </span>
        </div>

        {/* Editorial Grid: Typographic Statement + Studio Portrait */}
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-[var(--accent)]">
              {siteConfig.education} · Software Quality Assurance
            </p>

            <h1 className="font-display mt-4 text-4xl font-semibold leading-[1.06] text-[var(--text-primary)] sm:text-5xl lg:text-[3.75rem]">
              Breaking Bugs Before They{" "}
              <em className="font-normal italic text-[var(--accent)]">
                Break Your Product.
              </em>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              I help startups, developers, and businesses deliver reliable web
              applications through detailed manual testing, structured test case
              design, clear bug reporting, and REST API validation.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent-solid)] px-6 py-3 text-sm font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-solid-hover)]"
              >
                <span>Hire Me</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/#projects"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>Explore My Work</span>
              </Link>

              {siteConfig.cvUrl ? (
                <a
                  href={siteConfig.cvUrl}
                  download
                  className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-medium text-[var(--text-secondary)] underline-offset-4 hover:text-[var(--accent)] hover:underline"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
              ) : null}
            </div>

            {/* Clean Small-Font Summary Row */}
            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-[var(--border)] pt-6 text-xs sm:grid-cols-3">
              <div>
                <dt className="text-[11px] font-medium text-[var(--text-muted)]">
                  Focus
                </dt>
                <dd className="mt-1 font-semibold text-[var(--text-primary)]">
                  Manual &amp; Functional QA
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium text-[var(--text-muted)]">
                  Documentation
                </dt>
                <dd className="mt-1 font-semibold text-[var(--text-primary)]">
                  Test Cases &amp; Bug Reports
                </dd>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <dt className="text-[11px] font-medium text-[var(--text-muted)]">
                  Tools
                </dt>
                <dd className="mt-1 font-semibold text-[var(--text-primary)]">
                  Jira · Postman · DevTools
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Clean Editorial Portrait */}
          <div className="lg:col-span-5">
            <figure className="mx-auto max-w-sm lg:ml-auto lg:mr-0">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)]">
                {!imageError && siteConfig.profileImage ? (
                  <Image
                    src={siteConfig.profileImage}
                    alt="Vinod Yohan, Freelance Manual QA Tester and Software Engineering Graduate"
                    fill
                    priority
                    sizes="(max-width: 1024px) 384px, 420px"
                    className="object-cover object-top"
                    onError={() => setImageError(true)}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[var(--surface)]">
                    <span className="font-display text-5xl font-semibold text-[var(--accent)]">
                      {siteConfig.monogram}.
                    </span>
                  </div>
                )}
              </div>
              <figcaption className="mt-3 flex items-center justify-between border-t border-[var(--border)] pt-2.5 text-xs text-[var(--text-muted)]">
                <span className="font-semibold text-[var(--text-primary)]">
                  {siteConfig.name}
                </span>
                <span>{siteConfig.shortRole}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
