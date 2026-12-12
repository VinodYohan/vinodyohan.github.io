import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileSpreadsheet,
  FolderGit2,
  Users,
} from "lucide-react";
import { getProjectBySlug, qaProjects } from "@/data/projects";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return qaProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.shortDescription,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Featured QA Projects</span>
        </Link>

        {/* Header */}
        <header className="mt-6 border-b border-[var(--border)] pb-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-md bg-[var(--accent-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent)]">
              {project.category}
            </span>
            <span className="rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-0.5 text-xs font-medium text-[var(--text-secondary)]">
              {project.projectType}
            </span>
            {project.isCollaborative ? (
              <span className="inline-flex items-center gap-1 rounded-md border border-[var(--accent-border)] bg-[var(--surface)] px-2.5 py-0.5 text-xs font-medium text-[var(--text-primary)]">
                <Users className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                Collaborative Academic Project
              </span>
            ) : null}
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            {project.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            {project.fullOverview}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-solid)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-solid-hover)]"
              >
                <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                <span>View GitHub Repository</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}

            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
            >
              <span>Discuss a Similar QA Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </header>

        {/* Visual / Screenshots Section */}
        <section className="mt-8" aria-labelledby="project-artifacts-heading">
          <h2
            id="project-artifacts-heading"
            className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]"
          >
            Visual Preview &amp; Artifacts
          </h2>

          {project.screenshots.length > 0 ? (
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {project.screenshots.map((shot) => (
                <figure
                  key={shot.src}
                  className="surface-card overflow-hidden rounded-2xl"
                >
                  <div className="relative aspect-[16/10] w-full bg-[var(--surface-subtle)]">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="border-t border-[var(--border)] px-4 py-2.5 text-xs text-[var(--text-secondary)]">
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="surface-card mt-4 rounded-2xl p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-4">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
                  <FileSpreadsheet
                    className="h-4 w-4 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  {project.placeholderPreview.artifactType}
                </span>
                <span className="text-xs text-[var(--text-muted)]">
                  {project.placeholderPreview.environmentLabel}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.placeholderPreview.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                  >
                    {area}
                  </span>
                ))}
              </div>

              <p className="mt-5 text-xs leading-relaxed text-[var(--text-muted)]">
                Detailed test cases, bug report samples, and supporting
                documentation for this project are available upon request.
              </p>
            </div>
          )}
        </section>

        {/* Scope & Deliverables */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <section className="surface-card rounded-2xl p-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              Testing Scope
            </h2>
            <ul className="mt-4 space-y-3">
              {project.testingScope.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="surface-card rounded-2xl p-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              Deliverables
            </h2>
            <ul className="mt-4 space-y-3">
              {project.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Key Highlights & Tags */}
        <section className="surface-card mt-6 rounded-2xl p-6">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            Key Highlights
          </h2>
          <ul className="mt-4 space-y-2.5">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
              >
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 border-t border-[var(--border)] pt-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Technologies &amp; QA Methods
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>
    </article>
  );
}
