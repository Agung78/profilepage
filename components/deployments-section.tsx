"use client";

import Link from "next/link";
import { useRef, useState, type CSSProperties } from "react";
import { useSlidingIndicator } from "@/hooks/use-sliding-indicator";
import { Icon } from "@/lib/icons";
import {
  caseStudies,
  type CaseStudy,
  type CaseStudyDomain,
} from "@/lib/content";

type FilterValue = "All" | CaseStudyDomain;

const FILTERS: readonly FilterValue[] = [
  "All",
  "AI & Platforms",
  "Data & Cloud",
  "Fintech",
];

function TechLine({ tech, dark = false }: { tech: readonly string[]; dark?: boolean }) {
  return (
    <p
      className={`text-sm leading-relaxed ${
        dark ? "text-paper-mute" : "text-mute"
      }`}
    >
      {tech.join(" · ")}
    </p>
  );
}

function StudyLinks({ study, dark = false }: { study: CaseStudy; dark?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
      <Link
        href={`/work/${study.slug}`}
        className={`group inline-flex min-h-11 items-center gap-1.5 font-semibold underline underline-offset-4 transition-colors ${
          dark
            ? "text-paper decoration-flare-bright hover:text-flare-bright"
            : "text-ink decoration-flare hover:text-flare"
        }`}
      >
        <span>Read case study</span>
        <Icon
          icon="solar:arrow-left-linear"
          className="h-4 w-4 rotate-180 transition-transform duration-150 ease-out-quart group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </Link>
      {study.liveUrl && (
        <a
          href={study.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`group inline-flex min-h-11 items-center gap-1 font-medium underline underline-offset-4 transition-colors ${
            dark
              ? "text-paper-soft decoration-paper/40 hover:text-paper hover:decoration-paper"
              : "text-ink-soft decoration-line hover:text-flare hover:decoration-flare"
          }`}
        >
          <span>{study.liveLabel ?? "Visit live system"}</span>
          <Icon
            icon="solar:arrow-right-up-linear"
            className={`h-3.5 w-3.5 transition-[color,transform] duration-150 ease-out-quart group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
              dark ? "text-paper-mute group-hover:text-paper" : "text-mute group-hover:text-flare"
            }`}
            aria-hidden="true"
          />
          <span className="sr-only"> (opens in new tab)</span>
        </a>
      )}
    </div>
  );
}

function LeadFeature({ study }: { study: CaseStudy }) {
  return (
    <article className="border border-line border-t-2 border-t-ink bg-paper-deep p-6 sm:p-10 lg:p-12">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] lg:gap-16">
        <div className="flex flex-col justify-between gap-6">
          <div>
            <p className="text-sm font-medium text-flare">{study.client}</p>
            <h3 className="mt-3 break-words text-balance font-display text-3xl font-light leading-[1.08] tracking-[-0.02em] text-ink sm:text-4xl">
              {study.title}
            </h3>
            <p className="mt-4 font-mono text-sm text-mute tabular">
              {study.period}
            </p>
          </div>
          <TechLine tech={study.tech} />
        </div>

        <div className="space-y-6">
          <div>
            <h4 className="text-sm font-semibold text-ink">The problem</h4>
            <p className="mt-2 max-w-[62ch] text-pretty text-base leading-relaxed text-ink-soft">
              {study.problem}
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-ink">What went into production</h4>
            <p className="mt-2 max-w-[62ch] text-pretty text-base leading-relaxed text-ink-soft">
              {study.deployed}
            </p>
          </div>
          <div className="border border-line border-t-2 border-t-flare bg-paper p-5">
            <h4 className="text-sm font-semibold text-flare">Outcome</h4>
            <p className="mt-1.5 max-w-[60ch] text-pretty text-base leading-relaxed text-ink">
              {study.outcome}
            </p>
          </div>
          <StudyLinks study={study} />
        </div>
      </div>
    </article>
  );
}

/** Project 2 changes visual distance and ground polarity (dark ink close-up). */
function InvertedFeature({ study }: { study: CaseStudy }) {
  return (
    <article className="on-ink bg-ink px-6 py-10 text-paper sm:px-10 sm:py-14 lg:px-14 lg:py-16">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.25fr)] lg:gap-14">
        <div>
          <p className="text-sm font-medium text-flare-bright">{study.client}</p>
          <h3 className="mt-3 break-words text-balance font-display text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-paper sm:text-4xl">
            {study.title}
          </h3>
          <p className="mt-4 font-mono text-sm text-paper-mute tabular">
            {study.period}
          </p>
          <div className="mt-6">
            <TechLine tech={study.tech} dark />
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h4 className="text-sm font-semibold text-paper">The problem</h4>
            <p className="mt-2 max-w-[58ch] text-pretty text-base leading-[1.7] tracking-[0.008em] text-paper-soft">
              {study.problem}
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-paper">What went into production</h4>
            <p className="mt-2 max-w-[58ch] text-pretty text-base leading-[1.7] tracking-[0.008em] text-paper-soft">
              {study.deployed}
            </p>
          </div>
          <div className="border-t border-paper/20 pt-5">
            <h4 className="text-sm font-semibold text-flare-bright">Outcome</h4>
            <p className="mt-1.5 max-w-[58ch] text-pretty text-base leading-[1.7] tracking-[0.008em] text-paper">
              {study.outcome}
            </p>
          </div>
          <StudyLinks study={study} dark />
        </div>
      </div>
    </article>
  );
}

function IndexRow({
  study,
  animate = false,
  index = 0,
}: {
  study: CaseStudy;
  animate?: boolean;
  index?: number;
}) {
  const [open, setOpen] = useState(false);
  const panelId = `deployment-detail-${study.slug}`;

  return (
    <li
      style={
        animate
          ? ({ "--stagger": `${Math.min(index * 25, 100)}ms` } as CSSProperties)
          : undefined
      }
      className={`grid gap-5 border-b border-line py-8 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-12 ${
        animate ? "animate-list-item" : ""
      }`}
    >
      <div className="space-y-1">
        <p className="font-mono text-sm text-mute tabular">{study.period}</p>
        <p className="text-sm font-medium text-flare">{study.client}</p>
        <p className="text-sm text-mute">{study.domain}</p>
      </div>

      <div>
        <h3 className="break-words text-balance font-display text-2xl font-normal leading-snug tracking-[-0.015em] text-ink sm:text-[1.75rem]">
          {study.title}
        </h3>
        <p className="mt-3 max-w-[65ch] text-pretty text-base leading-relaxed text-ink-soft">
          {study.outcome}
        </p>

        <div className="mt-4">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex min-h-11 items-center gap-2 border border-line bg-paper-deep/60 px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-paper-deep"
          >
            <span>{open ? "Hide problem & build" : "Read problem & build"}</span>
            <Icon
              icon="solar:alt-arrow-down-linear"
              className={`h-4 w-4 text-mute transition-transform duration-200 ease-out-quart ${
                open ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>
          <div
            id={panelId}
            data-disclosure-panel=""
            aria-hidden={!open}
            className={`grid transition-[grid-template-rows,opacity,visibility] ${
              open
                ? "visible grid-rows-[1fr] opacity-100 duration-[260ms] ease-out-expo"
                : "invisible grid-rows-[0fr] opacity-0 duration-[180ms] ease-out-quart"
            }`}
          >
            <div className="min-h-0 overflow-hidden">
              <div className="pt-4">
                <div className="grid gap-6 border border-line bg-paper-deep/60 p-5 sm:grid-cols-2">
                  <div>
                    <h4 className="text-sm font-semibold text-ink">The problem</h4>
                    <p className="mt-1.5 text-pretty text-[0.95rem] leading-relaxed text-ink-soft">
                      {study.problem}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-ink">
                      What went into production
                    </h4>
                    <p className="mt-1.5 text-pretty text-[0.95rem] leading-relaxed text-ink-soft">
                      {study.deployed}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <TechLine tech={study.tech} />
          <StudyLinks study={study} />
        </div>
      </div>
    </li>
  );
}

export function DeploymentsSection() {
  const [filter, setFilter] = useState<FilterValue>("All");
  const [hasFiltered, setHasFiltered] = useState(false);
  const groupRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<HTMLButtonElement | null>(null);
  const indicator = useSlidingIndicator(groupRef, activeRef, [filter], "fill");

  const visible =
    filter === "All"
      ? caseStudies
      : caseStudies.filter((study) => study.domain === filter);

  const countFor = (value: FilterValue) =>
    value === "All"
      ? caseStudies.length
      : caseStudies.filter((study) => study.domain === value).length;

  const selectFilter = (value: FilterValue) => {
    if (value === filter) return;
    setFilter(value);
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
          aria-label="Filter deployments by domain"
          className="relative flex flex-wrap gap-2"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 z-0 h-px w-px origin-top-left bg-ink"
            style={indicator.style}
          />
          {FILTERS.map((value) => {
            const active = filter === value;
            return (
              <button
                key={value}
                ref={active ? activeRef : undefined}
                type="button"
                aria-pressed={active}
                onClick={() => selectFilter(value)}
                className={`relative z-10 min-h-11 border px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                  active
                    ? indicator.ready
                      ? "border-transparent bg-transparent text-paper"
                      : "border-ink bg-ink text-paper"
                    : "border-line bg-paper text-ink hover:border-ink hover:bg-paper-deep"
                }`}
              >
                {value}
                <span className="ml-1.5 font-mono text-xs opacity-75 tabular">
                  ({countFor(value)})
                </span>
              </button>
            );
          })}
        </div>
        <p className="text-sm text-mute tabular" aria-live="polite">
          Showing {visible.length} of {caseStudies.length} deployments
        </p>
      </div>

      {filter === "All" ? (
        <div
          key={filter}
          className={`mt-10 space-y-12 ${hasFiltered ? "animate-panel-enter" : ""}`}
        >
          <LeadFeature study={caseStudies[0]} />
          <InvertedFeature study={caseStudies[1]} />
          <ul className="border-t border-ink">
            {caseStudies.slice(2).map((study, idx) => (
              <IndexRow
                key={study.slug}
                study={study}
                animate={hasFiltered}
                index={idx}
              />
            ))}
          </ul>
        </div>
      ) : (
        <ul key={filter} className="mt-6 border-t border-ink">
          {visible.map((study, idx) => (
            <IndexRow
              key={study.slug}
              study={study}
              animate={hasFiltered}
              index={idx}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
