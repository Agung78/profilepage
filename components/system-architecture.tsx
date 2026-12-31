"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useMotionPrefs } from "@/hooks/use-motion-prefs";
import { useSlidingIndicator } from "@/hooks/use-sliding-indicator";
import { Icon } from "@/lib/icons";
import { systemArchitectures } from "@/lib/content";

const TIER_DELAYS_MS = [30, 170, 310] as const;
const CONNECTOR_STEM_DELAYS_MS = [110, 250] as const;
const CONNECTOR_HEAD_DELAYS_MS = [210, 350] as const;

export function SystemArchitecture() {
  const reduceMotion = useMotionPrefs();
  const [activeIndex, setActiveIndex] = useState(0);
  const [switchCount, setSwitchCount] = useState(0);
  const [enteredView, setEnteredView] = useState(false);
  const [hoveredTier, setHoveredTier] = useState<number | null>(null);
  const [pinnedTier, setPinnedTier] = useState<number | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const tablistRef = useRef<HTMLDivElement>(null);
  const activeTabRef = useRef<HTMLButtonElement | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const active = systemArchitectures[activeIndex];
  const inspectedTier = pinnedTier ?? hoveredTier;
  const indicator = useSlidingIndicator(tablistRef, activeTabRef, [activeIndex], "fill");
  const traceActive = !reduceMotion && (switchCount > 0 || enteredView);

  useEffect(() => {
    if (reduceMotion || enteredView) return;
    const node = rootRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setEnteredView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reduceMotion, enteredView]);

  useEffect(() => {
    if (pinnedTier === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPinnedTier(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [pinnedTier]);

  const selectTab = (idx: number) => {
    if (idx === activeIndex) return;
    setActiveIndex(idx);
    setSwitchCount((c) => c + 1);
    setHoveredTier(null);
    setPinnedTier(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const count = systemArchitectures.length;
    let next = idx;
    if (e.key === "ArrowRight") next = (idx + 1) % count;
    else if (e.key === "ArrowLeft") next = (idx - 1 + count) % count;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = count - 1;
    else return;

    e.preventDefault();
    selectTab(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div ref={rootRef} className="mt-10">
      <div className="flex flex-col gap-3 border-b border-line pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div
          ref={tablistRef}
          role="tablist"
          aria-label="Production systems"
          className="relative flex flex-wrap gap-2"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 z-0 h-px w-px origin-top-left bg-ink"
            style={indicator.style}
          />
          {systemArchitectures.map((system, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={system.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                  if (isSelected) activeTabRef.current = el;
                }}
                id={`tab-${system.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`panel-${system.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => selectTab(idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`relative z-10 min-h-11 border px-5 py-2.5 text-sm font-semibold transition-colors duration-200 ${
                  isSelected
                    ? indicator.ready
                      ? "border-transparent bg-transparent text-paper"
                      : "border-ink bg-ink text-paper"
                    : "border-line bg-paper text-ink hover:border-ink hover:bg-paper-deep"
                }`}
              >
                {system.name}
              </button>
            );
          })}
        </div>

        <p
          className="font-mono text-xs text-mute tabular"
          aria-live="polite"
          aria-label={`System ${activeIndex + 1} of ${systemArchitectures.length}`}
        >
          0{activeIndex + 1} / 0{systemArchitectures.length}
        </p>
      </div>

      {/* Stationary outer architectural chassis; only inner content updates on tab switch. */}
      <div
        id={`panel-${active.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${active.id}`}
        className="mt-8 border border-line border-t-2 border-t-ink bg-paper-deep p-6 sm:p-8 lg:p-10"
      >
        <div key={`${active.id}-${switchCount}`}>
          <div
            className={`flex flex-col gap-4 border-b border-line pb-6 md:flex-row md:items-end md:justify-between ${
              traceActive ? "animate-panel-enter" : ""
            }`}
          >
            <div>
              <h3 className="break-words font-display text-2xl font-normal tracking-[-0.015em] text-ink sm:text-3xl">
                {active.name}
              </h3>
              <p className="mt-2 max-w-[58ch] text-pretty text-base leading-relaxed text-ink-soft">
                {active.summary}
              </p>
              <p className="mt-2 text-sm text-mute">{active.role}</p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 md:items-end">
              <p className="font-mono text-sm text-ink tabular">{active.fact}</p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                <Link
                  href={`/work/${active.caseStudySlug}`}
                  className="group inline-flex min-h-11 items-center gap-1.5 font-semibold text-ink underline decoration-flare underline-offset-4 transition-colors hover:text-flare"
                >
                  <span>Read case study</span>
                  <Icon
                    icon="solar:arrow-left-linear"
                    className="h-4 w-4 rotate-180 transition-transform duration-150 ease-out-quart group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                {active.liveUrl && (
                  <a
                    href={active.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-11 items-center gap-1 font-medium text-ink-soft underline decoration-line underline-offset-4 transition-colors hover:text-flare hover:decoration-flare"
                  >
                    <span>{active.liveLabel ?? "Live system"}</span>
                    <Icon
                      icon="solar:arrow-right-up-linear"
                      className="h-3.5 w-3.5 text-mute transition-[color,transform] duration-150 ease-out-quart group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-flare"
                      aria-hidden="true"
                    />
                    <span className="sr-only"> (opens in new tab)</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* 3-tier architectural topology with left-to-right trace & interactive spotlighting */}
          <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-stretch lg:gap-0">
            {active.tiers.map((tier, tierIdx) => {
              const isCore = tierIdx === 1;
              const isFocused = inspectedTier === tierIdx;
              const isDimmed = inspectedTier !== null && !isFocused;
              const isPinned = pinnedTier === tierIdx;
              const arrowConnected =
                inspectedTier !== null &&
                (tierIdx === inspectedTier - 1 || tierIdx === inspectedTier);
              const arrowDimmed = inspectedTier !== null && !arrowConnected;

              return (
                <div key={tier.label} className="contents">
                  <div
                    onMouseEnter={() => setHoveredTier(tierIdx)}
                    onMouseLeave={() => setHoveredTier(null)}
                    className={`relative flex flex-col border bg-paper p-5 transition-[opacity,border-color] duration-200 sm:p-6 ${
                      isFocused
                        ? isCore
                          ? "border-flare/80 opacity-100"
                          : "border-ink/60 opacity-100"
                        : isDimmed
                          ? "border-line opacity-75"
                          : "border-line opacity-100"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      style={
                        {
                          "--arch-delay": `${TIER_DELAYS_MS[tierIdx]}ms`,
                        } as CSSProperties
                      }
                      className={`pointer-events-none absolute inset-x-[-1px] -top-px h-[2px] ${
                        traceActive ? "animate-arch-rule" : ""
                      } ${isCore ? "bg-flare" : isFocused ? "bg-ink" : "bg-ink/40"}`}
                    />

                    <div
                      style={
                        {
                          "--arch-delay": `${TIER_DELAYS_MS[tierIdx]}ms`,
                        } as CSSProperties
                      }
                      className={traceActive ? "animate-arch-tier" : ""}
                    >
                      <button
                        type="button"
                        aria-pressed={isPinned}
                        onClick={() =>
                          setPinnedTier((prev) => (prev === tierIdx ? null : tierIdx))
                        }
                        className="flex w-full items-baseline justify-between gap-3 text-left transition-colors"
                      >
                        <span
                          className={`text-sm font-semibold ${
                            isCore ? "text-flare" : "text-ink"
                          }`}
                        >
                          {tier.label}
                        </span>
                        <span
                          className={`font-mono text-xs tabular ${
                            isPinned ? "text-flare" : "text-mute"
                          }`}
                          aria-hidden="true"
                        >
                          0{tierIdx + 1}
                        </span>
                      </button>

                      <ul className="mt-4 space-y-3 text-[0.95rem] leading-snug text-ink-soft">
                        {tier.items.map((item) => (
                          <li
                            key={item}
                            className="border-b border-line/70 pb-3 last:border-0 last:pb-0"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {tierIdx < active.tiers.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="flex items-center justify-center lg:px-3"
                    >
                      {/* Vertical connector on mobile */}
                      <svg
                        className={`h-6 w-4 transition-colors duration-200 lg:hidden ${
                          arrowDimmed ? "text-line" : "text-flare"
                        }`}
                        viewBox="0 0 16 24"
                        fill="none"
                      >
                        <line
                          x1="8"
                          y1="0"
                          x2="8"
                          y2="20"
                          pathLength={1}
                          stroke="currentColor"
                          strokeWidth={arrowConnected ? "2" : "1.5"}
                          style={
                            {
                              "--arch-delay": `${CONNECTOR_STEM_DELAYS_MS[tierIdx]}ms`,
                            } as CSSProperties
                          }
                          className={traceActive ? "animate-arch-stem" : ""}
                        />
                        <path
                          d="M3 16L8 21L13 16"
                          stroke="currentColor"
                          strokeWidth={arrowConnected ? "2" : "1.5"}
                          style={
                            {
                              "--arch-delay": `${CONNECTOR_HEAD_DELAYS_MS[tierIdx]}ms`,
                            } as CSSProperties
                          }
                          className={traceActive ? "animate-arch-head-y" : ""}
                        />
                      </svg>

                      {/* Horizontal connector on desktop */}
                      <svg
                        className={`hidden h-4 w-7 transition-colors duration-200 lg:block ${
                          arrowDimmed ? "text-line" : "text-flare"
                        }`}
                        viewBox="0 0 28 16"
                        fill="none"
                      >
                        <line
                          x1="0"
                          y1="8"
                          x2="24"
                          y2="8"
                          pathLength={1}
                          stroke="currentColor"
                          strokeWidth={arrowConnected ? "2" : "1.5"}
                          style={
                            {
                              "--arch-delay": `${CONNECTOR_STEM_DELAYS_MS[tierIdx]}ms`,
                            } as CSSProperties
                          }
                          className={traceActive ? "animate-arch-stem" : ""}
                        />
                        <path
                          d="M19 3L25 8L19 13"
                          stroke="currentColor"
                          strokeWidth={arrowConnected ? "2" : "1.5"}
                          style={
                            {
                              "--arch-delay": `${CONNECTOR_HEAD_DELAYS_MS[tierIdx]}ms`,
                            } as CSSProperties
                          }
                          className={traceActive ? "animate-arch-head" : ""}
                        />
                      </svg>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
