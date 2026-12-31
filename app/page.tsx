import { BaliClock } from "@/components/bali-clock";
import { CareerTimeline } from "@/components/career-timeline";
import { ContactCard, SiteFooter } from "@/components/contact-card";
import { Credibility } from "@/components/credibility";
import { DeploymentsSection } from "@/components/deployments-section";
import { FlowPipeline } from "@/components/flow-pipeline";
import { Hero } from "@/components/hero";
import { SiteNav } from "@/components/site-nav";
import { SystemArchitecture } from "@/components/system-architecture";
import { person, proofFigures, stackGroups } from "@/lib/content";

function Section({
  id,
  title,
  lede,
  bordered = true,
  density = "generous",
  children,
}: {
  id: string;
  title: string;
  lede?: string;
  bordered?: boolean;
  density?: "generous" | "compact";
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={`mx-auto max-w-6xl px-5 sm:px-8 ${
        bordered ? "border-t border-line" : ""
      } ${density === "compact" ? "py-16 sm:py-20" : "py-20 sm:py-28"}`}
    >
      <h2 className="max-w-3xl break-words text-balance font-display text-[clamp(1.75rem,4.6vw,3.5rem)] font-light leading-[1.05] tracking-[-0.025em] text-ink">
        {title}
      </h2>
      {lede && (
        <p className="mt-4 max-w-[60ch] text-pretty text-lg leading-relaxed text-ink-soft">
          {lede}
        </p>
      )}
      {children}
    </section>
  );
}

/** Server component; interactive tabs, filters, nav, hero motion and copy button are client islands. */
export default function Home() {
  return (
    <>
      <SiteNav />

      <main id="main">
        <Hero />

        <Section
          id="systems"
          title="Systems in production"
          lede="Switch between three live architectures to inspect how edge sources, core services, analytics and governance fit together."
        >
          <SystemArchitecture />
        </Section>

        <Section
          id="work"
          title="Selected deployments"
          lede="Six systems framed the way the client reads them: the problem, what shipped, and the outcome."
        >
          <DeploymentsSection />
        </Section>

        <section
          id="impact"
          aria-label="Measured outcomes"
          className="border-y border-line bg-paper-deep"
        >
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
            <h2 className="sr-only">Measured outcomes</h2>
            <div className="grid gap-12 md:grid-cols-3 md:gap-10">
              {proofFigures.map((item) => (
                <div key={item.label} className="border-t-2 border-ink pt-6">
                  <p className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-light leading-[1.02] tracking-[-0.03em] text-ink tabular">
                    {item.figure}
                  </p>
                  <p className="mt-3 text-base font-semibold text-ink">
                    {item.label}
                  </p>
                  <p className="mt-2 max-w-[34ch] text-pretty text-[0.95rem] leading-relaxed text-ink-soft">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Section
          id="how"
          title="How an engagement runs"
          lede="The same four beats on every deployment, from the first conversation with the client to the number they report upward."
          bordered={false}
          density="compact"
        >
          <FlowPipeline />
        </Section>

        <Section id="stack" title="What goes into a deployment" density="compact">
          <dl className="mt-10 border-t border-ink">
            {stackGroups.map((group) => (
              <div
                key={group.title}
                className="-mx-3 grid gap-2 border-b border-line px-3 py-5 transition-colors hover:bg-paper-deep/60 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-10"
              >
                <dt className="font-display text-xl text-ink">{group.title}</dt>
                <dd className="text-pretty text-base leading-relaxed text-ink-soft">
                  {group.items.join(" · ")}
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section
          id="journey"
          title="From lecture hall to production platforms"
          lede="Eight years across teaching, data engineering, fintech and client-embedded platforms. Kyron Engineering runs alongside full-time leadership at HeyRCG!."
        >
          <CareerTimeline />
        </Section>

        <Section
          id="credentials"
          title="Education, certifications & languages"
          density="compact"
        >
          <Credibility />
        </Section>

        <section id="contact" className="on-ink bg-ink text-paper">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <h2 className="max-w-3xl break-words text-balance font-display text-[clamp(1.75rem,4.6vw,3.5rem)] font-normal leading-[1.05] tracking-[-0.025em]">
              Have a client problem that needs to ship?
            </h2>
            <p className="mt-5 max-w-[60ch] text-pretty text-lg leading-[1.7] tracking-[0.008em] text-paper-soft">
              Based in {person.location} (
              <BaliClock variant="inline" className="font-mono text-base text-paper" />
              ), working with teams across {person.remoteFor}.{" "}
              {person.availability}.
            </p>
            <ContactCard />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
