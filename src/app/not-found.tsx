import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center px-4 py-20">
      <div className="surface-card max-w-md rounded-2xl p-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
          404 · Page Not Found
        </p>
        <h1 className="mt-3 text-2xl font-bold text-[var(--text-primary)]">
          This page could not be found
        </h1>
        <p className="mt-2.5 text-sm text-[var(--text-secondary)]">
          The page you are looking for may have moved or does not exist.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[var(--accent-solid)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-solid-hover)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return to Home</span>
        </Link>
      </div>
    </section>
  );
}
