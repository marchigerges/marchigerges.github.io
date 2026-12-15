import { processSteps } from "@/content/site";

/** Compact six-step timeline: horizontal rail on desktop, vertical on mobile. */
export function ProcessTimeline() {
  return (
    <ol className="relative grid gap-0 md:grid-cols-3 md:gap-x-10 md:gap-y-14 xl:grid-cols-6 xl:gap-x-6">
      {/* Desktop rail */}
      <span aria-hidden className="absolute inset-x-0 top-[7px] hidden h-px bg-line-2 xl:block" />
      {processSteps.map((s, i) => (
        <li key={s.title} className="reveal relative grid grid-cols-[28px_1fr] gap-x-5 pb-10 md:block md:pb-0" style={{ transitionDelay: `${i * 60}ms` }}>
          {/* Mobile rail */}
          {i < processSteps.length - 1 && (
            <span aria-hidden className="absolute bottom-0 left-[7px] top-5 w-px bg-line-2 md:hidden" />
          )}
          <span aria-hidden className="relative z-10 mt-0.5 block size-[15px] rounded-full border border-lime bg-ink md:mt-0">
            {i === 0 && <span className="absolute inset-[3px] rounded-full bg-lime" />}
          </span>
          <div className="md:mt-7">
            <p className="font-display text-sm font-semibold text-lime">Step {String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-2 font-display text-xl font-semibold leading-tight tracking-tight">{s.title}</h3>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-mute">{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
