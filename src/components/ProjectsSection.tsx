"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  FileSpreadsheet,
  FolderGit2,
  Users,
  X,
} from "lucide-react";
import { qaProjects, type QAProject } from "@/data/projects";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

function ProjectPreviewBanner({ project }: { project: QAProject }) {
  const firstScreenshot = project.screenshots[0];

  if (firstScreenshot) {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--surface-subtle)]">
        <Image
          src={firstScreenshot.src}
          alt={firstScreenshot.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div className="relative flex aspect-[16/9] w-full flex-col justify-between border-b border-[var(--border)] bg-[var(--surface-subtle)] p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-semibold text-[var(--accent)]">
          {project.projectType}
        </span>
        <span className="rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-[10px] font-medium text-[var(--text-muted)]">
          {project.placeholderPreview.environmentLabel}
        </span>
      </div>

      <div className="my-auto py-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)]">
          <FileSpreadsheet
            className="h-4 w-4 shrink-0 text-[var(--accent)]"
            aria-hidden="true"
          />
          <span className="line-clamp-1">
            {project.placeholderPreview.artifactType}
          </span>
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {project.placeholderPreview.focusAreas.map((area) => (
            <span
              key={area}
              className="rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]"
            >
              {area}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
        <span>QA Documentation &amp; Test Artifacts</span>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<QAProject | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const openProjectModal = (
    project: QAProject,
    trigger: HTMLButtonElement | null
  ) => {
    lastTriggerRef.current = trigger;
    setSelectedProject(project);
  };

  const closeProjectModal = () => {
    setSelectedProject(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  useEffect(() => {
    if (!selectedProject) return;
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeProjectModal();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="border-b border-[var(--border)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Featured QA Projects"
            title="Hands-On Quality Assurance & Testing Work"
            description="Practical manual testing, test case documentation, REST API validation, and Playwright fundamentals projects. Select any project to inspect its testing scope and deliverables."
          />
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {qaProjects.map((project, index) => (
            <Reveal key={project.slug} delayMs={Math.min(index * 55, 240)}>
              <article className="surface-card surface-card-interactive flex h-full flex-col overflow-hidden rounded-xl">
                <ProjectPreviewBanner project={project} />

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <span className="font-semibold uppercase tracking-wider text-[var(--accent)]">
                      {project.category}
                    </span>
                    {project.isCollaborative ? (
                      <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
                        <Users className="h-3 w-3" aria-hidden="true" />
                        Team Project
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-3 text-lg font-bold leading-snug text-[var(--text-primary)]">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.shortDescription}
                  </p>

                  {/* Tech Metadata Line */}
                  <p className="mt-4 text-xs leading-relaxed text-[var(--text-muted)]">
                    {project.technologies.slice(0, 4).join(" · ")}
                  </p>

                  {/* Actions */}
                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
                    <button
                      type="button"
                      onClick={(e) =>
                        openProjectModal(project, e.currentTarget)
                      }
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
                    >
                      <span>Quick Overview</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <Link
                      href={`/projects/${project.slug}`}
                      className="text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
                    >
                      Full Page →
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Accessible Project Detail Modal */}
      {selectedProject ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
          onClick={closeProjectModal}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[var(--border)] bg-[var(--surface)] px-5 py-4 sm:px-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-[var(--accent)]">
                    {selectedProject.category}
                  </span>
                  <span className="text-[var(--text-muted)]">·</span>
                  <span className="font-medium text-[var(--text-secondary)]">
                    {selectedProject.projectType}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-1 text-xl font-bold text-[var(--text-primary)]"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeProjectModal}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="space-y-6 p-5 sm:p-6">
              {selectedProject.isCollaborative ? (
                <div className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-3 text-xs leading-relaxed text-[var(--text-primary)]">
                  <strong className="font-semibold text-[var(--accent)]">
                    Collaborative Academic Project:
                  </strong>{" "}
                  Completed as part of a university team project, where my focus
                  was UI/UX contribution and manual testing.
                </div>
              ) : null}

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Overview
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {selectedProject.fullOverview}
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)]/60 p-4">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                    Testing Scope
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {selectedProject.testingScope.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)]/60 p-4">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                    QA Deliverables
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {selectedProject.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Tools &amp; Focus Tags
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
                {selectedProject.githubUrl ? (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-subtle)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                  >
                    <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                    <span>View Repository</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                    <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Repository link available upon request
                  </span>
                )}

                <Link
                  href={`/projects/${selectedProject.slug}`}
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-solid)] px-4 py-2 text-xs font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-solid-hover)]"
                >
                  <span>Open Full Project Page</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
