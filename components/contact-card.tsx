"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/lib/icons";
import { person } from "@/lib/content";

type CopyState = "idle" | "copied" | "error";

export function ContactCard() {
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const emailLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (copyState === "idle") return;
    const ms = copyState === "error" ? 3600 : 2200;
    const timer = window.setTimeout(() => setCopyState("idle"), ms);
    return () => window.clearTimeout(timer);
  }, [copyState]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopyState("copied");
    } catch {
      /* Clipboard blocked — highlight the email text so Cmd/Ctrl+C works immediately,
         and surface inline guidance while the mailto link beside it remains usable. */
      try {
        const el = emailLinkRef.current;
        if (el && typeof window.getSelection === "function") {
          const range = document.createRange();
          range.selectNodeContents(el);
          const selection = window.getSelection();
          selection?.removeAllRanges();
          selection?.addRange(range);
        }
      } catch {
        // Ignore selection errors in restricted environments.
      }
      setCopyState("error");
    }
  };

  return (
    <div className="mt-10 md:pb-6">
      <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div className="relative">
          <p className="font-mono text-xs text-paper-mute">Email</p>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <a
              ref={emailLinkRef}
              href={`mailto:${person.email}`}
              className="inline-block break-all py-0.5 font-display text-xl font-normal text-paper underline decoration-flare-bright decoration-2 transition-colors hover:text-flare-bright sm:break-normal sm:text-4xl sm:leading-[2.5rem]"
            >
              {person.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className={`group inline-flex min-h-11 min-w-[6.75rem] items-center justify-center border px-3.5 py-2 text-sm font-semibold transition-colors ${
                copyState === "copied"
                  ? "border-flare-bright text-flare-bright"
                  : copyState === "error"
                    ? "border-flare-bright/70 text-paper-soft hover:bg-paper hover:text-ink"
                    : "border-paper/60 text-paper hover:bg-paper hover:text-ink"
              }`}
            >
              <span className="inline-flex items-center gap-1.5 transition-transform duration-150 ease-out-quart group-active:translate-y-px">
                {copyState === "copied" ? (
                  <>
                    <svg
                      viewBox="0 0 16 16"
                      className="h-4 w-4 shrink-0"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        pathLength={1}
                        d="M3.5 8.5L6.5 11.5L12.5 4.5"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="animate-check-draw"
                      />
                    </svg>
                    Copied
                  </>
                ) : copyState === "error" ? (
                  "Email selected"
                ) : (
                  <>
                    <Icon icon="solar:copy-linear" className="h-4 w-4" aria-hidden="true" />
                    Copy
                  </>
                )}
              </span>
            </button>
          </div>
          <p
            aria-live="polite"
            className={`mt-2 min-h-[1.35rem] text-sm transition-opacity duration-200 md:absolute md:left-0 md:top-full md:mt-2 ${
              copyState === "copied"
                ? "text-flare-bright opacity-100"
                : copyState === "error"
                  ? "text-paper-soft opacity-100"
                  : "opacity-0"
            }`}
          >
            {copyState === "copied"
              ? "Copied to clipboard — ready to paste."
              : copyState === "error"
                ? "Clipboard blocked — email highlighted above, or click it to open your mail app."
                : "\u00A0"}
          </p>
        </div>

        <ul className="flex flex-wrap gap-3">
          <li>
            <a
              href={person.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-11 items-center border border-paper/60 px-4 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-paper hover:text-ink"
            >
              <span className="inline-flex items-center gap-2 transition-transform duration-150 ease-out-quart group-active:translate-y-px">
                <Icon icon="solar:case-round-linear" className="h-4 w-4" aria-hidden="true" />
                LinkedIn
                <Icon
                  icon="solar:arrow-right-up-linear"
                  className="h-3.5 w-3.5 text-paper-mute transition-[color,transform] duration-150 ease-out-quart group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                  aria-hidden="true"
                />
              </span>
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          </li>
          <li>
            <a
              href={person.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-11 items-center border border-paper/60 px-4 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-paper hover:text-ink"
            >
              <span className="inline-flex items-center gap-2 transition-transform duration-150 ease-out-quart group-active:translate-y-px">
                <Icon icon="solar:code-square-linear" className="h-4 w-4" aria-hidden="true" />
                GitHub
                <Icon
                  icon="solar:arrow-right-up-linear"
                  className="h-3.5 w-3.5 text-paper-mute transition-[color,transform] duration-150 ease-out-quart group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                  aria-hidden="true"
                />
              </span>
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          </li>
          <li>
            <a
              href={person.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-11 items-center bg-paper px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-flare-bright"
            >
              <span className="inline-flex items-center gap-2 transition-transform duration-150 ease-out-quart group-active:translate-y-px">
                <Icon
                  icon="solar:download-linear"
                  className="h-4 w-4 transition-transform duration-150 ease-out-quart group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
                Résumé (PDF)
              </span>
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}

export function SocialRow() {
  return (
    <ul className="flex items-center gap-2">
      {[
        {
          href: person.linkedin,
          label: "LinkedIn",
          icon: "solar:case-round-linear",
          external: true,
        },
        {
          href: person.github,
          label: "GitHub",
          icon: "solar:code-square-linear",
          external: true,
        },
        {
          href: `mailto:${person.email}`,
          label: "Email",
          icon: "solar:letter-linear",
          external: false,
        },
      ].map(({ href, label, icon, external }) => (
        <li key={label}>
          <a
            href={href}
            {...(external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="inline-flex h-11 w-11 items-center justify-center border border-paper/60 text-paper transition-colors hover:bg-paper hover:text-ink"
          >
            <span className="sr-only">
              {external ? `${label} (opens in new tab)` : label}
            </span>
            <Icon icon={icon} className="h-4 w-4" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function SiteFooter() {
  return (
    <footer className="on-ink bg-ink text-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 border-t border-paper/15 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="text-sm text-paper-soft">
          © {new Date().getFullYear()} {person.name} · {person.currentRole},{" "}
          {person.currentCompany}
        </p>
        <SocialRow />
      </div>
    </footer>
  );
}
