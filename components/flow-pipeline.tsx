import { engagement } from "@/lib/content";

/** The engagement arc: problem, embedded, shipped, measured. */
export function FlowPipeline() {
  return (
    <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {engagement.map((item, idx) => (
        <li
          key={item.step}
          className="group relative border-t-2 border-ink pt-5"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -top-[2px] h-[2px] origin-left scale-x-0 bg-flare transition-transform duration-200 ease-out-expo group-hover:scale-x-100"
          />
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-display text-3xl font-light tracking-[-0.02em] text-ink">
              {item.step}
            </h3>
            <span className="font-mono text-xs text-mute tabular" aria-hidden="true">
              0{idx + 1}
            </span>
          </div>
          <p className="mt-3 text-base font-semibold text-ink">{item.title}</p>
          <p className="mt-2.5 text-pretty text-[0.95rem] leading-relaxed text-ink-soft">
            {item.body}
          </p>
        </li>
      ))}
    </ol>
  );
}
