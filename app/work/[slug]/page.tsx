import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/contact-card";
import { SiteNav } from "@/components/site-nav";
import { Icon } from "@/lib/icons";
import { SITE_URL, caseStudies } from "@/lib/content";

/* Next 15: params is a Promise. Unknown slugs 404 at build time (static export). */
export const dynamicParams = false;

type PageProps = { params: Promise<{ slug: string }> };

function findStudyIndex(slug: string) {
  return caseStudies.findIndex((s) => s.slug === slug);
}

/** Trim to <= max chars at a word boundary, adding an ellipsis when cut. */
function clip(text: string, max = 160) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const i = cut.lastIndexOf(" ");
  return (i > 0 ? cut.slice(0, i) : cut) + "…";
}

export function generateStaticParams() {
  return caseStudies.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const idx = findStudyIndex(slug);
  if (idx === -1) notFound();
  const study = caseStudies[idx];

  const title = `${study.title} — ${study.client}`;
  const description = clip(study.problem);
  const url = `${SITE_URL}/work/${study.slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url },
  };
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-12 border-t border-ink pt-8">
      <h2 className="font-display text-2xl leading-tight text-ink sm:text-3xl">{title}</h2>
      <div className="mt-4 max-w-[65ch] text-pretty text-base leading-relaxed text-ink-soft">
        {children}
      </div>
    </section>
  );
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const idx = findStudyIndex(slug);
  if (idx === -1) notFound();
  const study = caseStudies[idx];
  const prev = caseStudies[(idx - 1 + caseStudies.length) % caseStudies.length];
  const next = caseStudies[(idx + 1) % caseStudies.length];

  const url = `${SITE_URL}/work/${study.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: study.title, item: url },
    ],
  };

  return (
    <>
      <SiteNav base="/" activeSection="#work" />

      <main id="main" className="mx-auto max-w-4xl px-5 pb-20 pt-28 sm:px-8 sm:pb-28 sm:pt-36">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />

        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-mute">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="underline decoration-line underline-offset-4 transition-colors hover:text-flare hover:decoration-flare">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/#work" className="underline decoration-line underline-offset-4 transition-colors hover:text-flare hover:decoration-flare">
                Selected work
              </Link>
            </li>
          </ol>
        </nav>

        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm">
          <p className="font-medium text-flare">{study.client}</p>
          <p className="font-mono text-mute tabular">{study.period}</p>
          <p className="text-mute">{study.domain}</p>
        </div>

        <h1 className="mt-4 text-balance font-display text-[clamp(2rem,5vw,3.5rem)] font-light leading-[1.04] tracking-[-0.025em] text-ink">
          {study.title}
        </h1>

        {study.liveUrl && (
          <p className="mt-6">
            <a
              href={study.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-11 items-center border border-ink px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              <span className="inline-flex items-center gap-2 transition-transform duration-150 ease-out-quart group-active:translate-y-px">
                Visit {study.liveLabel ?? "live system"}
                <Icon
                  icon="solar:arrow-right-up-linear"
                  className="h-4 w-4 transition-transform duration-150 ease-out-quart group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          </p>
        )}

        <Section title="Problem">
          <p>{study.problem}</p>
        </Section>

        <Section title="What went into production">
          <p>{study.deployed}</p>
        </Section>

        <Section title="Outcome">
          <div className="on-ink bg-ink p-6 text-paper">
            <p className="leading-[1.7] tracking-[0.008em] text-paper">{study.outcome}</p>
          </div>
        </Section>

        <p className="mt-10 text-sm text-mute">{study.tech.join(" · ")}</p>

        <nav
          aria-label="Adjacent deployments"
          className="mt-14 grid gap-6 border-t border-ink pt-8 sm:grid-cols-2"
        >
          <Link
            href={`/work/${prev.slug}`}
            className="group block min-h-11 border-b border-line pb-5 sm:border-b-0 sm:pb-0"
          >
            <span className="inline-flex items-center gap-1.5 text-sm text-mute">
              <Icon
                icon="solar:arrow-left-linear"
                className="h-4 w-4 transition-transform duration-150 ease-out-quart group-hover:-translate-x-1"
                aria-hidden="true"
              />
              Previous deployment
            </span>
            <span className="mt-1 block font-display text-xl text-ink transition-colors group-hover:text-flare">
              {prev.client}: {prev.title}
            </span>
          </Link>
          <Link
            href={`/work/${next.slug}`}
            className="group block min-h-11 sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 text-sm text-mute sm:flex-row-reverse">
              <Icon
                icon="solar:arrow-left-linear"
                className="h-4 w-4 rotate-180 transition-transform duration-150 ease-out-quart group-hover:translate-x-1"
                aria-hidden="true"
              />
              Next deployment
            </span>
            <span className="mt-1 block font-display text-xl text-ink transition-colors group-hover:text-flare">
              {next.client}: {next.title}
            </span>
          </Link>
        </nav>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-line pt-8">
          <Link
            href="/#work"
            className="inline-flex min-h-11 items-center gap-2 bg-ink px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-flare"
          >
            <Icon icon="solar:arrow-left-linear" className="h-4 w-4" aria-hidden="true" />
            Back to all deployments
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center text-sm font-semibold text-ink underline decoration-flare underline-offset-4 hover:text-flare"
          >
            Home
          </Link>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
