import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteNav } from "@/components/site-nav";
import { Icon } from "@/lib/icons";
import { SITE_URL, caseStudies } from "@/lib/content";

/* Next 15: params is a Promise. Unknown slugs 404 at build time (static export). */
export const dynamicParams = false;

type PageProps = { params: Promise<{ slug: string }> };

function findStudy(slug: string) {
  return caseStudies.find((s) => s.slug === slug);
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
  const study = findStudy(slug);
  if (!study) notFound();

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
      <div className="mt-4 max-w-[65ch] text-pretty leading-relaxed">{children}</div>
    </section>
  );
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = findStudy(slug);
  if (!study) notFound();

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
      <SiteNav base="/" />

      <main id="main" className="mx-auto max-w-4xl px-5 pb-20 pt-32 sm:px-8 sm:pb-28 sm:pt-40">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />

        <p className="font-mono text-xs text-flare">{study.client}</p>
        <h1 className="mt-3 text-balance font-display text-[clamp(2rem,5vw,3.5rem)] font-light leading-[1.05] tracking-[-0.02em] text-ink">
          {study.title}
        </h1>
        <p className="mt-4 font-mono text-xs text-mute tabular">{study.period}</p>

        <Section title="Problem">
          <p>{study.problem}</p>
        </Section>

        <Section title="What went into production">
          <p>{study.deployed}</p>
        </Section>

        <Section title="Outcome">
          <div className="on-ink bg-ink p-5 text-paper">
            <p className="leading-relaxed">{study.outcome}</p>
          </div>
        </Section>

        <ul className="mt-10 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-mute">
          {study.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>

        <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-line pt-8">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 bg-ink px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-flare"
          >
            <Icon icon="solar:arrow-left-linear" className="h-4 w-4" aria-hidden="true" />
            Back to all deployments
          </Link>
          <Link href="/" className="text-sm font-semibold text-ink underline decoration-flare underline-offset-4 hover:text-flare">
            Home
          </Link>
        </div>
      </main>
    </>
  );
}
