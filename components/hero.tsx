"use client";

import { useRef } from "react";
import { BaliClock } from "@/components/bali-clock";
import { useMotionPrefs } from "@/hooks/use-motion-prefs";
import { Icon } from "@/lib/icons";
import { EASE, gsap, useGSAP } from "@/lib/motion";
import { nowStrip, person, summary } from "@/lib/content";

/**
 * Calm opening motion: content is readable from first paint (no opacity-0 hide
 * or sliced clip), settling gently into place. Reduced motion skips entirely.
 */
export function Hero() {
  const reduce = useMotionPrefs();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reduce) return;
      const delay = document.documentElement.dataset.splash === "skip" ? 0 : 0.72;
      gsap
        .timeline({ delay, defaults: { ease: EASE } })
        .from("[data-line]", { y: 12, duration: 0.45, stagger: 0.06, clearProps: "transform" })
        .from("[data-fade]", { y: 8, duration: 0.4, stagger: 0.05, clearProps: "transform" }, "-=0.25");
    },
    { scope: root, dependencies: [reduce] }
  );

  return (
    <section id="top" ref={root} className="mx-auto max-w-6xl px-5 pb-20 pt-28 sm:px-8 sm:pb-24 sm:pt-36">
      <h1 className="max-w-5xl break-words text-balance font-display text-[clamp(2.25rem,7.2vw,6rem)] font-light leading-[0.96] tracking-[-0.035em] text-ink">
        <span className="sr-only">
          {person.name}, {person.currentRole} —{" "}
        </span>
        <span data-line className="block">
          Client problems,
        </span>
        <span data-line className="block">
          shipped to production.
        </span>
      </h1>

      <div className="mt-10 grid gap-10 lg:mt-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.95fr)] lg:gap-16">
        <div data-fade>
          <p className="text-base font-medium text-ink">
            {person.name} — {person.currentRole}, {person.currentCompany}
          </p>
          <p className="mt-4 max-w-[52ch] text-pretty text-lg leading-relaxed text-ink-soft sm:text-xl sm:leading-snug">
            {summary[0]}
          </p>
          <p className="mt-3 max-w-[52ch] text-pretty text-base leading-relaxed text-mute">
            {summary[1]}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="group inline-flex min-h-11 items-center justify-center bg-ink px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-flare"
            >
              <span className="inline-flex items-center gap-2 transition-transform duration-150 ease-out-quart group-active:translate-y-px">
                Email Agung
              </span>
            </a>
            <a
              href="#work"
              className="group inline-flex min-h-11 items-center justify-center border border-ink px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              <span className="inline-flex items-center gap-2 transition-transform duration-150 ease-out-quart group-active:translate-y-px">
                Selected work
                <Icon
                  icon="solar:arrow-down-linear"
                  className="h-4 w-4 transition-transform duration-150 ease-out-quart group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </a>
          </div>
        </div>

        <aside
          data-fade
          aria-label="Current status"
          className="self-start border border-line border-t-2 border-t-ink bg-paper-deep px-6 py-6 sm:px-7 sm:py-7"
        >
          <dl className="divide-y divide-line">
            {nowStrip.map((item) => (
              <div key={item.label} className="py-4 first:pt-0 last:pb-0">
                <dt className="text-sm font-medium text-mute">{item.label}</dt>
                <dd className="mt-1 text-pretty text-[0.95rem] leading-snug text-ink tabular">
                  {item.value}
                </dd>
                {item.label === "Based" && <BaliClock variant="ledger" className="mt-1.5" />}
              </div>
            ))}
          </dl>
          <p className="mt-5 border-t border-line pt-4 text-sm leading-relaxed text-ink-soft">
            {person.availability}.
          </p>
        </aside>
      </div>
    </section>
  );
}
