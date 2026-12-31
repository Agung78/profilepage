"use client";

import { useRef, useState, type CSSProperties } from "react";
import { useSlidingIndicator } from "@/hooks/use-sliding-indicator";
import { Icon } from "@/lib/icons";
import { roles, type Role } from "@/lib/content";

type RoleFilter = "all" | "active" | "eng-lead" | "teaching";

const FILTERS: { id: RoleFilter; label: string; match: (r: Role) => boolean }[] = [
  { id: "all", label: "All roles", match: () => true },
  { id: "active", label: "Active", match: (r) => r.current },
  {
    id: "eng-lead",
    label: "Engineering & Leadership",
    match: (r) => r.category === "engineering" || r.category === "leadership",
  },
  {
    id: "teaching",
    label: "Teaching & Academic",
    match: (r) => r.category === "teaching",
  },
];

/** Filterable career ledger sourced directly from LinkedIn. */
export function CareerTimeline() {
  const [filter, setFilter] = useState<RoleFilter>("all");
  const [hasFiltered, setHasFiltered] = useState(false);
  const groupRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<HTMLButtonElement | null>(null);
  const indicator = useSlidingIndicator(groupRef, activeRef, [filter], "fill");
  const activeDef = FILTERS.find((f) => f.id === filter) ?? FILTERS[0];
  const visible = roles.filter(activeDef.match);

  const selectFilter = (id: RoleFilter) => {
    if (id === filter) return;
    setFilter(id);
    setHasFiltered(true);
  };

  return (
    <div className="mt-10">
      <div
        data-no-print=""
        className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-center sm:justify-between"
      >
        <div
          ref={groupRef}
          role="group"
          aria-label="Filter career roles"
          className="relative flex flex-wrap gap-2"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 z-0 h-px w-px origin-top-left bg-ink"
            style={indicator.style}
          />
          {FILTERS.map((f) => {
            const active = filter === f.id;
            const count = roles.filter(f.match).length;
            return (
              <button
                key={f.id}
                ref={active ? activeRef : undefined}
                type="button"
                aria-pressed={active}
                onClick={() => selectFilter(f.id)}
                className={`relative z-10 min-h-11 border px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                  active
                    ? indicator.ready
                      ? "border-transparent bg-transparent text-paper"
                      : "border-ink bg-ink text-paper"
                    : "border-line bg-paper text-ink hover:border-ink hover:bg-paper-deep"
                }`}
              >
                {f.label}
                <span className="ml-1.5 font-mono text-xs opacity-75 tabular">
                  ({count})
                </span>
              </button>
            );
          })}
        </div>
        <p className="text-sm text-mute tabular" aria-live="polite">
          Showing {visible.length} of {roles.length} roles
        </p>
      </div>

      <ol key={filter} className="mt-2 border-t border-ink">
        {visible.map((role, idx) => (
          <li
            key={`${role.company}-${role.title}`}
            style={
              hasFiltered
                ? ({ "--stagger": `${Math.min(idx * 25, 100)}ms` } as CSSProperties)
                : undefined
            }
            className={`grid gap-4 border-b border-line md:grid-cols-[14rem_minmax(0,1fr)] md:gap-10 ${
              role.points.length > 0 ? "py-8" : "py-6"
            } ${hasFiltered ? "animate-list-item" : ""}`}
          >
            <div className="space-y-1 text-sm leading-relaxed">
              <p className="font-mono text-sm text-ink tabular">{role.period}</p>
              <p className="text-mute">
                {[role.type, role.location].filter(Boolean).join(" · ")}
              </p>
              {role.current && (
                <p className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-flare">
                  <span className="h-1.5 w-1.5 rounded-full bg-flare" aria-hidden="true" />
                  Active
                </p>
              )}
            </div>

            <div>
              <h3 className="font-display text-2xl font-normal leading-snug text-ink">
                {role.title}
                <span className="text-mute"> — {role.company}</span>
              </h3>

              {role.points.length > 0 && (
                <ul className="mt-4 max-w-[65ch] space-y-2.5 text-[0.95rem] leading-relaxed text-ink-soft">
                  {role.points.map((point) => (
                    <li
                      key={point}
                      className="relative pl-4 text-pretty before:absolute before:left-0 before:top-[0.75em] before:h-px before:w-2 before:bg-flare"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              )}

              {role.links && role.links.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  {role.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex min-h-11 items-center gap-1 font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:text-flare hover:decoration-flare"
                      >
                        <span>{link.label}</span>
                        <Icon
                          icon="solar:arrow-right-up-linear"
                          className="h-3.5 w-3.5 text-mute transition-[color,transform] duration-150 ease-out-quart group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-flare"
                          aria-hidden="true"
                        />
                        <span className="sr-only"> (opens in new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
