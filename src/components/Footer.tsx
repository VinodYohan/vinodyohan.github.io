import React from "react";
import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { contactConfig, siteConfig } from "@/config/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)] py-10 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Identity */}
          <div>
            <Link
              href="/#home"
              className="inline-flex items-center gap-2.5 text-base font-bold text-[var(--text-primary)]"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-xs font-extrabold text-[var(--accent)]">
                {siteConfig.monogram}.
              </span>
              <span>{siteConfig.name}</span>
            </Link>
            <p className="mt-2 text-xs text-[var(--text-secondary)]">
              {siteConfig.shortRole} · {siteConfig.education}
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer Navigation">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--text-secondary)]">
              {siteConfig.navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[var(--accent)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-2.5">
            <a
              href={`mailto:${contactConfig.email}`}
              aria-label="Email Vinod Yohan"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={contactConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Vinod Yohan on LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>

            {contactConfig.githubUrl ? (
              <a
                href={contactConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vinod Yohan on GitHub"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-[var(--border)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>
            © {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <p>Manual Software Quality Assurance Portfolio</p>
        </div>
      </div>
    </footer>
  );
}
