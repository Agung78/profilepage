import Link from "next/link";
import { SiteFooter } from "@/components/contact-card";
import { SiteNav } from "@/components/site-nav";
import { caseStudies } from "@/lib/content";
import { Icon } from "@/lib/icons";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};

const QUICK_ROUTES = [
  { href: "/#systems", label: "Systems in production", path: "/#systems" },
  { href: "/#work", label: "Selected deployments", path: "/#work" },
  { href: "/#contact", label: "Contact", path: "/#contact" },
] as const;

export default function NotFound() {
  return (
    <div className="flex min-h-[100svh] flex-col">
      <SiteNav base="/" />
      <main
        id="main"
        className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-5 pb-20 pt-28 sm:px-8 sm:pt-32"
      >
        <p className="font-mono text-xs text-flare tabular">HTTP 404</p>
        <h1 className="mt-3 text-balance font-display text-[clamp(2rem,6vw,3.5rem)] font-light leading-[1.08] tracking-[-0.025em] text-ink">
          This route doesn&rsquo;t resolve.
        </h1>
        <p className="mt-4 max-w-[56ch] text-pretty text-base leading-relaxed text-ink-soft">
          The page you were after isn&rsquo;t here. Head back to the home page
          or jump directly to a known route below.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href="/"
            className="group inline-flex min-h-11 w-fit items-center bg-ink px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-flare"
          >
            <span className="inline-flex items-center gap-2 transition-transform duration-150 ease-out-quart group-active:translate-y-px">
              <Icon
                icon="solar:arrow-left-linear"
                className="h-4 w-4 transition-transform duration-150 ease-out-quart group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              Back to the main page
            </span>
          </Link>
          <Link
            href="/#work"
            className="group inline-flex min-h-11 w-fit items-center border border-ink px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            <span className="transition-transform duration-150 ease-out-quart group-active:translate-y-px">
              Selected deployments
            </span>
          </Link>
        </div>

        <section
          aria-labelledby="known-routes-heading"
          className="mt-12 border-t border-ink pt-6"
        >
          <h2
            id="known-routes-heading"
            className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-mute"
          >
            Known routes
          </h2>

          <ul className="mt-4 divide-y divide-line border-b border-line">
            {QUICK_ROUTES.map((route) => (
              <li key={route.href}>
                <Link
                  href={route.href}
                  className="group flex min-h-11 flex-col justify-between gap-1 py-3 transition-colors sm:flex-row sm:items-baseline sm:gap-6"
                >
                  <span className="font-display text-lg text-ink transition-colors group-hover:text-flare">
                    {route.label}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-mute tabular">
                    <span>{route.path}</span>
                    <Icon
                      icon="solar:arrow-right-up-linear"
                      className="h-3.5 w-3.5 transition-[color,transform] duration-150 ease-out-quart group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-flare"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </li>
            ))}
            {caseStudies.map((study, idx) => (
              <li key={study.slug}>
                <Link
                  href={`/work/${study.slug}`}
                  className="group flex min-h-11 flex-col justify-between gap-1 py-3 transition-colors sm:flex-row sm:items-baseline sm:gap-6"
                >
                  <span className="font-display text-lg text-ink transition-colors group-hover:text-flare">
                    {study.client}
                    <span className="text-mute"> — {study.title}</span>
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs text-mute tabular">
                    <span>0{idx + 1}</span>
                    <Icon
                      icon="solar:arrow-right-up-linear"
                      className="h-3.5 w-3.5 transition-[color,transform] duration-150 ease-out-quart group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-flare"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
