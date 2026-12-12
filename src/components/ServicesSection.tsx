import React from "react";
import {
  Bug,
  CheckSquare,
  ClipboardList,
  Compass,
  Globe,
  Layout,
  MonitorSmartphone,
  Webhook,
} from "lucide-react";
import { services, type ServiceIconName } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

function ServiceIcon({ name }: { name: ServiceIconName }) {
  const iconClass = "h-4 w-4 text-[var(--accent)]";
  switch (name) {
    case "globe":
      return <Globe className={iconClass} aria-hidden="true" />;
    case "check-square":
      return <CheckSquare className={iconClass} aria-hidden="true" />;
    case "layout":
      return <Layout className={iconClass} aria-hidden="true" />;
    case "compass":
      return <Compass className={iconClass} aria-hidden="true" />;
    case "monitor-smartphone":
      return <MonitorSmartphone className={iconClass} aria-hidden="true" />;
    case "clipboard-list":
      return <ClipboardList className={iconClass} aria-hidden="true" />;
    case "bug":
      return <Bug className={iconClass} aria-hidden="true" />;
    case "webhook":
      return <Webhook className={iconClass} aria-hidden="true" />;
  }
}

export function ServicesSection() {
  return (
    <section
      id="services"
      className="border-b border-[var(--border)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Services"
            title="Manual QA Services Tailored for Reliable Releases"
            description="Focused quality assurance support for startups, agencies, developers, and small businesses—covering web interfaces, core functionality, documentation, and API checks."
          />
        </Reveal>

        {/* Clean 2-Column Hairline Grid (No unwanted numbering) */}
        <div className="mt-12 grid border-t border-l border-[var(--border)] bg-[var(--surface)] md:grid-cols-2">
          {services.map((service, index) => (
            <Reveal
              key={service.id}
              delayMs={Math.min(index * 35, 180)}
              className="border-r border-b border-[var(--border)]"
            >
              <article className="flex h-full flex-col p-6 transition-colors hover:bg-[var(--surface-subtle)]/60 sm:p-7">
                <div className="flex items-center gap-2.5">
                  <ServiceIcon name={service.icon} />
                  <h3 className="text-base font-bold tracking-tight text-[var(--text-primary)] sm:text-lg">
                    {service.title}
                  </h3>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {service.description}
                </p>

                <div className="mt-auto pt-5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                    Deliverables
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                    {service.deliverables.join("  ·  ")}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
