import { Icon } from "@/lib/icons";
import { certifications, education, languages } from "@/lib/content";

export function Credibility() {
  return (
    <div className="mt-10 grid gap-12 border-t border-ink pt-10 lg:grid-cols-3 lg:gap-10">
      <div>
        <h3 className="font-display text-2xl font-normal text-ink">Education</h3>
        <ul className="mt-5 divide-y divide-line">
          {education.map((item) => (
            <li key={item.school} className="py-4 first:pt-0 last:pb-0">
              <p className="text-base font-medium text-ink">{item.school}</p>
              <p className="mt-1 text-[0.95rem] text-ink-soft">{item.credential}</p>
              <p className="mt-1 font-mono text-sm text-mute tabular">{item.period}</p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="font-display text-2xl font-normal text-ink">Certifications</h3>
        <ul className="mt-5 divide-y divide-line">
          {certifications.map((cert) => (
            <li key={cert.url} className="py-3.5 first:pt-0 last:pb-0">
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline text-[0.95rem] font-medium leading-snug text-ink underline decoration-line underline-offset-4 transition-colors hover:text-flare hover:decoration-flare"
              >
                <span>{cert.name}</span>
                <Icon
                  icon="solar:arrow-right-up-linear"
                  className="ml-1 inline-block h-3.5 w-3.5 align-[-0.12em] text-mute transition-colors group-hover:text-flare"
                  aria-hidden="true"
                />
                <span className="sr-only"> (opens in new tab)</span>
              </a>
              <p className="mt-1 text-sm text-mute tabular">
                {cert.issuer} · {cert.date} · {cert.credit}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="font-display text-2xl font-normal text-ink">Languages</h3>
        <dl className="mt-5 divide-y divide-line">
          {languages.map((l) => (
            <div key={l.name} className="flex items-baseline justify-between gap-4 py-3.5 first:pt-0 last:pb-0">
              <dt className="text-[0.95rem] font-medium text-ink">{l.name}</dt>
              <dd className="text-sm text-mute">{l.level}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
